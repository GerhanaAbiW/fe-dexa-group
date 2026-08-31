import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { Button } from './button'

interface PaginationProps {
  page: number
  totalPages: number
  totalItems: number
  isLoading?: boolean
  onPageChange: (page: number) => void
}

export const Pagination = ({
  page,
  totalPages,
  totalItems,
  isLoading = false,
  onPageChange,
}: PaginationProps) => {
  const [pendingDirection, setPendingDirection] = useState<'previous' | 'next' | null>(null)

  const changePage = (nextPage: number, direction: 'previous' | 'next') => {
    setPendingDirection(direction)
    onPageChange(nextPage)
  }

  if (totalPages <= 1) {
    return totalItems > 0
      ? <p className="m-0 border-t border-[#ececef] px-[22px] py-4 text-xs text-[#85878e]">Total {totalItems} data</p>
      : null
  }

  return (
    <nav className="flex flex-col items-center justify-between gap-3 border-t border-[#ececef] px-[22px] py-4 sm:flex-row" aria-label="Pagination">
      <p className="m-0 text-xs text-[#85878e]">Halaman {page} dari {totalPages} · {totalItems} data</p>
      <div className="flex gap-2">
        <Button
          className="min-h-10 px-3.5 text-xs"
          type="button"
          variant="secondary"
          disabled={page <= 1 || isLoading}
          isLoading={isLoading && pendingDirection === 'previous'}
          onClick={() => changePage(page - 1, 'previous')}
        >
          <ChevronLeft size={16} /> Sebelumnya
        </Button>
        <Button
          className="min-h-10 px-3.5 text-xs"
          type="button"
          variant="secondary"
          disabled={page >= totalPages || isLoading}
          isLoading={isLoading && pendingDirection === 'next'}
          onClick={() => changePage(page + 1, 'next')}
        >
          Berikutnya <ChevronRight size={16} />
        </Button>
      </div>
    </nav>
  )
}
