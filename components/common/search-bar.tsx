'use client'

import { useCallback } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { searchSchema, type SearchFormValues } from '@/lib/validations/game'

interface SearchBarProps {
  defaultValue?: string
}

export function SearchBar({ defaultValue }: SearchBarProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const { register, handleSubmit } = useForm<SearchFormValues>({
    resolver: zodResolver(searchSchema),
    defaultValues: { query: defaultValue ?? '' },
  })

  const onSubmit = useCallback(
    (values: SearchFormValues) => {
      const params = new URLSearchParams(searchParams.toString())
      if (values.query) {
        params.set('q', values.query)
      } else {
        params.delete('q')
      }
      router.push(`/?${params.toString()}`)
    },
    [router, searchParams]
  )

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="relative max-w-sm">
      <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        {...register('query')}
        placeholder="게임 검색..."
        className="pl-9"
        aria-label="게임 검색"
      />
    </form>
  )
}
