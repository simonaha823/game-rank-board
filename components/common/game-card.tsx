import Image from 'next/image'
import Link from 'next/link'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { StarRating } from '@/components/common/star-rating'
import type { Game } from '@/types'

interface GameCardProps {
  game: Game
}

export function GameCard({ game }: GameCardProps) {
  return (
    <Link href={`/game/${game.slug}`} className="block h-full">
      <Card className="h-full overflow-hidden transition-shadow hover:shadow-lg">
        {/* 썸네일 영역 */}
        <div className="relative aspect-video bg-muted">
          {game.thumbnail ? (
            <Image
              src={game.thumbnail}
              alt={game.title}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              이미지 없음
            </div>
          )}
        </div>

        <CardHeader className="pb-2 pt-4">
          <h3 className="line-clamp-2 text-base font-semibold leading-snug">
            {game.title}
          </h3>
        </CardHeader>

        <CardContent className="space-y-2 pb-4">
          <StarRating rating={game.rating} />
          {game.category && (
            <Badge variant="secondary">{game.category}</Badge>
          )}
        </CardContent>
      </Card>
    </Link>
  )
}
