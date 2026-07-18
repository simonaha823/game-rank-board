// PRD 9.1 기반 게임 데이터 타입
export interface Game {
  id: string
  slug: string
  title: string
  rating: number
  category: string
  tags: string[]
  releaseDate?: string
  playTime?: number
  content: string
  thumbnail?: string
  status: 'Draft' | 'Published'
  createdAt: string
}
