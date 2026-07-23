import { Suspense } from 'react'
import { getAllGames } from '@/lib/notion'
import { GameGrid } from '@/components/common/game-grid'
import { CategoryTabs } from '@/components/common/category-tabs'
import { SearchBar } from '@/components/common/search-bar'

interface SearchParams {
  category?: string
  q?: string
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  // searchParams를 사용하므로 이 라우트는 항상 동적 렌더링된다.
  // 캐싱은 lib/notion.ts의 getAllGames()에서 unstable_cache로 처리한다.
  const { category, q } = await searchParams
  const allGames = await getAllGames()

  // 카테고리 목록 추출 (중복 제거)
  const categories = Array.from(
    new Set(allGames.map((g) => g.category).filter(Boolean))
  )

  // 카테고리 + 검색어 필터링
  let games = allGames
  if (category) {
    games = games.filter((g) => g.category === category)
  }
  if (q) {
    const query = q.toLowerCase()
    games = games.filter((g) => g.title.toLowerCase().includes(query))
  }

  return (
    <div className="mx-auto max-w-screen-2xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 space-y-4">
        <h1 className="text-3xl font-bold">게임 랭크 기재</h1>
        <p className="text-muted-foreground">
          플레이한 게임들을 별점 순으로 정렬해 보여드립니다.
        </p>

        {/* useSearchParams 사용 컴포넌트는 Suspense로 감싸야 함 */}
        <Suspense fallback={<div className="h-10 animate-pulse rounded bg-muted" />}>
          <SearchBar defaultValue={q} />
        </Suspense>

        <Suspense fallback={<div className="h-10 animate-pulse rounded bg-muted" />}>
          <CategoryTabs categories={categories} selectedCategory={category} />
        </Suspense>
      </div>

      <GameGrid games={games} />
    </div>
  )
}
