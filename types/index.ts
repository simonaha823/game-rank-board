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
  // 게임별 예상 비용(원). 실제 Notion 데이터베이스에 Price 속성이 아직 없어 항상 undefined일 수 있다.
  price?: number
  content: string
  thumbnail?: string
  // 실제 노션 데이터베이스는 PRD가 가정한 Select(Draft/Published)가 아니라
  // Status 타입(시작 전/진행 중/완료)을 사용하므로 원본 상태명을 그대로 보존한다.
  status: string
  createdAt: string
}
