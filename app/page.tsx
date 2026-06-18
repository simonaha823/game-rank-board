import { ShowcaseClient } from '@/components/examples/showcase-client'

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="px-4 py-24 sm:py-32 md:py-40">
        <div className="mx-auto max-w-screen-xl">
          <div className="flex flex-col items-center justify-center gap-6 text-center mb-12">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
              shadcn/ui{' '}
              <span className="text-primary">컴포넌트 쇼케이스</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl">
              설치된 모든 shadcn/ui 컴포넌트를 인터랙티브하게 시연합니다.
              아래 예제들을 클릭하거나 상호작용해보세요.
            </p>
          </div>

          <div className="mx-auto max-w-screen-xl">
            <ShowcaseClient />
          </div>
        </div>
      </section>
    </div>
  )
}
