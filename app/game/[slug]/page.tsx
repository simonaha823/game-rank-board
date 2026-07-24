import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Metadata } from 'next'
import { getAllGames } from '@/lib/notion'
import { formatPrice } from '@/lib/utils'
import { StarRating } from '@/components/common/star-rating'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { PrintButton } from '@/components/common/print-button'
import { CopyLinkButton } from '@/components/common/copy-link-button'

// ISR: 1시간마다 재검증
export const revalidate = 3600

interface PageParams {
  slug: string
}

export async function generateStaticParams(): Promise<PageParams[]> {
  const games = await getAllGames()
  return games.map((game) => ({ slug: game.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>
}): Promise<Metadata> {
  const { slug } = await params
  const games = await getAllGames()
  const game = games.find((g) => g.slug === slug)
  if (!game) return {}
  return {
    title: game.title,
    description: game.content.slice(0, 160) || `${game.title} - 게임 랭크 기재`,
  }
}

export default async function GameDetailPage({
  params,
}: {
  params: Promise<PageParams>
}) {
  const { slug } = await params
  const games = await getAllGames()
  const currentIndex = games.findIndex((g) => g.slug === slug)

  if (currentIndex === -1) {
    notFound()
  }

  const game = games[currentIndex]
  if (!game) notFound()

  const prevGame = currentIndex > 0 ? games[currentIndex - 1] : undefined
  const nextGame =
    currentIndex < games.length - 1 ? games[currentIndex + 1] : undefined

  return (
    <article className="mx-auto max-w-screen-md px-4 py-8 sm:px-6">
      {/* 뒤로가기 + 인쇄(PDF 다운로드) */}
      <div className="mb-6 flex items-center justify-between no-print">
        <Link
          href="/"
          className="inline-flex items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ChevronLeft className="mr-1 size-4" />
          목록으로
        </Link>
        <div className="flex items-center gap-2 no-print">
          <CopyLinkButton />
          <PrintButton />
        </div>
      </div>

      {/* 게임 제목 */}
      <h1 className="mb-4 text-3xl font-bold">{game.title}</h1>

      {/* 별점 + 카테고리 + 태그 */}
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <StarRating rating={game.rating} />
        {game.category && (
          <Badge variant="secondary">{game.category}</Badge>
        )}
        {game.tags.map((tag) => (
          <Badge key={tag} variant="outline">
            {tag}
          </Badge>
        ))}
      </div>

      {/* 추가 정보 */}
      <div className="mb-6 flex flex-wrap gap-4 text-sm text-muted-foreground">
        {game.releaseDate && (
          <span>출시일: {game.releaseDate}</span>
        )}
        {game.playTime !== undefined && (
          <span>플레이시간: {game.playTime}시간</span>
        )}
        {/* 다른 필드와 달리 값이 없어도 숨기지 않고 폴백 문구를 항상 노출한다 */}
        <span>
          예상 비용: {game.price !== undefined ? formatPrice(game.price) : '가격 정보 없음'}
        </span>
      </div>

      {/* 썸네일 */}
      {game.thumbnail && (
        <div className="relative mb-6 aspect-video overflow-hidden rounded-lg">
          <Image
            src={game.thumbnail}
            alt={game.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      )}

      {/* 게임 설명 및 리뷰 본문 */}
      {game.content && (
        <div className="mb-8">
          <p className="whitespace-pre-wrap leading-relaxed text-muted-foreground">
            {game.content}
          </p>
        </div>
      )}

      {/* 이전/다음 네비게이션 */}
      <div className="flex items-center justify-between border-t border-border pt-6 no-print">
        {prevGame ? (
          <Button variant="ghost" asChild>
            <Link href={`/game/${prevGame.slug}`}>
              <ChevronLeft className="mr-1 size-4" />
              <span className="line-clamp-1 max-w-[140px]">{prevGame.title}</span>
            </Link>
          </Button>
        ) : (
          <div />
        )}

        {nextGame ? (
          <Button variant="ghost" asChild>
            <Link href={`/game/${nextGame.slug}`}>
              <span className="line-clamp-1 max-w-[140px]">{nextGame.title}</span>
              <ChevronRight className="ml-1 size-4" />
            </Link>
          </Button>
        ) : (
          <div />
        )}
      </div>
    </article>
  )
}
