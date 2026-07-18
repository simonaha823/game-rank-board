'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'

interface CategoryTabsProps {
  categories: string[]
  selectedCategory?: string
}

export function CategoryTabs({ categories, selectedCategory }: CategoryTabsProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const currentValue = selectedCategory ?? '전체'

  const handleChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value === '전체') {
      params.delete('category')
    } else {
      params.set('category', value)
    }
    router.push(`/?${params.toString()}`)
  }

  return (
    <Tabs value={currentValue} onValueChange={handleChange}>
      <TabsList className="h-auto flex-wrap">
        <TabsTrigger value="전체">전체</TabsTrigger>
        {categories.map((cat) => (
          <TabsTrigger key={cat} value={cat}>
            {cat}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  )
}
