import { Client, isFullDatabase, isFullPage } from '@notionhq/client'
import type { PageObjectResponse } from '@notionhq/client/build/src/api-endpoints'
import { unstable_cache } from 'next/cache'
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

function getStatusName(prop: NotionProperty): string {
  if (prop.type !== 'status') return ''
  return prop.status?.name ?? ''
}

function getDate(prop: NotionProperty): string | undefined {
  if (prop.type !== 'date') return undefined
  return prop.date?.start ?? undefined
}

function getRichText(prop: NotionProperty): string {
  if (prop.type !== 'rich_text') return ''
  return prop.rich_text.map((t) => t.plain_text).join('')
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
  // Category는 PRD 가정(Select)과 달리 실제 노션 데이터베이스에서 rich_text로 구성되어 있다.
  const category = props['Category'] ? getRichText(props['Category']) : ''
  // Tags는 PRD 가정(Multi-select)과 달리 실제로는 다른 데이터베이스를 참조하는 relation이라
  // 이름 해석에 추가 API 호출이 필요하다. 현재 범위에서는 해석하지 않고 빈 배열로 둔다.
  const tags: string[] = []
  // 실제 노션 데이터베이스의 속성명이 'ReleaaseDate'(오타)로 되어 있다.
  const releaseDate = props['ReleaaseDate'] ? getDate(props['ReleaaseDate']) : undefined
  const playTime = props['PlayTime'] ? getNumber(props['PlayTime']) : undefined
  // 실제 노션 데이터베이스에 Price 속성이 아직 없어 현재는 항상 undefined로 안전 반환된다.
  const price = props['Price'] ? getNumber(props['Price']) : undefined
  const content = props['Content'] ? getRichText(props['Content']) : ''
  // Thumbnail도 PRD 가정(Files & media)과 달리 실제로는 rich_text(URL 문자열)로 구성되어 있다.
  const thumbnailText = props['Thumbnail'] ? getRichText(props['Thumbnail']) : ''
  const thumbnail = thumbnailText || undefined
  // Status는 PRD 가정(Select: Draft/Published)과 달리 실제로는 노션의 Status 타입(시작 전/진행 중/완료)이다.
  // 개인 아카이브 성격상 Draft/Published 구분이 무의미해 필터링 없이 원본 상태명만 보존한다.
  const status = props['Status'] ? getStatusName(props['Status']) : ''

  return {
    id: page.id,
    slug: createSlug(title),
    title,
    rating,
    category,
    tags,
    releaseDate,
    playTime,
    price,
    content,
    thumbnail,
    status,
    createdAt: page.created_time,
  }
}

// database_id로부터 실제 조회에 필요한 data_source_id를 조회한다.
// @notionhq/client v5(2025-09-03 API)부터 database_id와 data_source_id가 분리되어,
// 노션 URL의 32자리 ID(database_id)를 그대로 dataSources.query에 넘기면 object_not_found가 발생한다.
async function resolveDataSourceId(): Promise<string | undefined> {
  const database = await notion.databases.retrieve({ database_id: databaseId })
  if (!isFullDatabase(database)) return undefined
  return database.data_sources[0]?.id
}

// 노션 API 원본 호출 (캐싱 미적용)
async function fetchAllGamesFromNotion(): Promise<Game[]> {
  if (!databaseId) return []
  try {
    const dataSourceId = await resolveDataSourceId()
    if (!dataSourceId) return []

    // 개인 게임 아카이브 성격상 Draft/Published 구분이 없어 Status 필터 없이 전체 조회한다.
    const response = await notion.dataSources.query({
      data_source_id: dataSourceId,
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

// 게임 전체 조회 (Rating 내림차순 정렬)
// searchParams를 사용하는 app/page.tsx는 라우트 자체가 동적 렌더링되므로
// revalidate export는 효과가 없어, 데이터 페칭 계층에서 unstable_cache로 캐싱한다.
// 노션 API 레이트 리밋(초당 3요청) 대응을 위해 1시간(3600초) 캐싱한다.
export const getAllGames = unstable_cache(
  fetchAllGamesFromNotion,
  ['games-all'],
  { revalidate: 3600, tags: ['games'] }
)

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
