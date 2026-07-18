import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StarRatingProps {
  rating: number
  max?: number
  className?: string
}

export function StarRating({ rating, max = 5, className }: StarRatingProps) {
  return (
    <div
      className={cn('flex items-center gap-0.5', className)}
      aria-label={`별점 ${rating}점 / ${max}점`}
    >
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            'size-4',
            i < Math.floor(rating)
              ? 'fill-yellow-400 text-yellow-400'
              : 'fill-none text-muted-foreground'
          )}
        />
      ))}
      <span className="ml-1 text-sm font-medium text-muted-foreground">
        {rating.toFixed(1)}
      </span>
    </div>
  )
}
