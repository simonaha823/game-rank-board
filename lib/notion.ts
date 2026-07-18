import { Client, isFullPage } from '@notionhq/client'
import type { PageObjectResponse } from '@notionhq/client/build/src/api-endpoints'
import type { Game } from '@/types'

const notion = new Client({
  auth: process.env.NOTION_API_KEY,
})

const databaseId = process.env.NOTION_DATABASE_ID ?? ''

type NotionProperty = PageObjectResponse['properties'][string]

function getTitleText(prop: NotionProperty): string {
  if (prop.type !== 'title') return ''
  return prop.title.map((t) => t.plain_text).join('')
}

function getNumber(prop: NotionProperty): number | undefined {
  if (prop.type !== 'number') return undefined
  return prop.number ?? undefined
}

function getSelectName(prop: NotionProperty): string {
  if (prop.type !== 'select') return ''
  return prop.select?.name ?? ''
}

function getMultiSelect(prop: NotionProperty): string[] {
  if (prop.type !== 'multi_select') return []
  return prop.multi_select.map((s) => s.name)
}

function getDate(prop: NotionProperty): string | undefined {
  if (prop.type !== 'date') return undefined
  return prop.date?.start ?? undefined
}

function getRichText(prop: NotionProperty): string {
  if (prop.type !== 'rich_text') return ''
  return prop.rich_text.map((t) => t.plain_text).join('')
}

function getFirstFileUrl(prop: NotionProperty): string | undefined {
  if (prop.type !== 'files' || prop.files.length === 0) return undefined
  const file = prop.files[0]
  if (!file) return undefined
  if (file.type === 'external') return file.external.url
  if (file.type === 'file') return file.file.url
  return undefined
}

// 게임 제목으로 URL 친화적 slug 생성
function createSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^\w\s가-힣-]/g, '')
    .replace(/\s+/g, '-')
    .slice(0, 100)
}

function notionPageToGame(page: PageObjectResponse): Game {
  const props = page.properties

  const title = props['Title'] ? getTitleText(props['Title']) : '제목 없음'
  const rating = props['Rating'] ? (getNumber(props['Rating']) ?? 0) : 0
  const category = props['Category'] ? getSelectName(props['Category']) : ''
  const tags = props['Tags'] ? getMultiSelect(props['Tags']) : []
  const releaseDate = props['Release Date'] ? getDate(props['Release Date']) : undefined
  const playTime = props['PlayTime'] ? getNumber(props['PlayTime']) : undefined
  const content = props['Content'] ? getRichText(props['Content']) : ''
  const thumbnail = props['Thumbnail'] ? getFirstFileUrl(props['Thumbnail']) : undefined
  const statusName = props['Status'] ? getSelectName(props['Status']) : 'Draft'
  const status: 'Draft' | 'Published' = statusName === 'Published' ? 'Published' : 'Draft'

  return {
    id: page.id,
    slug: createSlug(title),
    title,
    rating,
    category,
    tags,
    releaseDate,
    playTime,
    content,
    thumbnail,
    status,
    createdAt: page.created_time,
  }
}

// Published 게임 전체 조회 (Rating 내림차순 정렬)
// @notionhq/client v5: databases.query → dataSources.query, database_id → data_source_id
export async function getAllGames(): Promise<Game[]> {
  if (!databaseId) return []
  try {
    const response = await notion.dataSources.query({
      data_source_id: databaseId,
      filter: {
        property: 'Status',
        select: { equals: 'Published' },
      },
      sorts: [
        { property: 'Rating', direction: 'descending' },
        { property: 'Title', direction: 'ascending' },
      ],
    })
    return response.results.filter(isFullPage).map(notionPageToGame)
  } catch {
    return []
  }
}

// 슬러그로 단일 게임 조회
export async function getGameBySlug(slug: string): Promise<Game | null> {
  const games = await getAllGames()
  return games.find((g) => g.slug === slug) ?? null
}

// 카테고리별 게임 조회
export async function getGamesByCategory(category: string): Promise<Game[]> {
  const games = await getAllGames()
  return games.filter((g) => g.category === category)
}

// 게임명 검색
export async function searchGames(query: string): Promise<Game[]> {
  const games = await getAllGames()
  const lower = query.toLowerCase()
  return games.filter((g) => g.title.toLowerCase().includes(lower))
}
