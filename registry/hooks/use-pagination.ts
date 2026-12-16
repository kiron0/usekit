import * as React from "react"

interface Options {
  totalItems: number
  itemsPerPage: number
  maxVisiblePages?: number
  resetOnTotalItemsChange?: boolean
  initialPage?: number
}

interface Return {
  currentPage: number
  totalPages: number
  totalItems: number
  nextPage: () => void
  prevPage: () => void
  goToPage: (page: number) => void
  startIndex: number
  endIndex: number
  pageNumbers: number[]
  canPreviousPage: boolean
  canNextPage: boolean
  hasPreviousEllipsis: boolean
  hasNextEllipsis: boolean
}

export function usePagination({
  totalItems,
  itemsPerPage,
  initialPage = 1,
  maxVisiblePages = 5,
  resetOnTotalItemsChange = true,
}: Options): Return {
  const safeItemsPerPage = Math.max(1, itemsPerPage)
  const safeTotalItems = Math.max(0, totalItems)
  const totalPages = Math.max(1, Math.ceil(safeTotalItems / safeItemsPerPage))
  const safeInitialPage = Math.min(Math.max(1, initialPage), totalPages)

  const [currentPage, setCurrentPage] = React.useState(safeInitialPage)

  const [previousTotal, setPreviousTotal] = React.useState(safeTotalItems)
  if (previousTotal !== safeTotalItems) {
    setPreviousTotal(safeTotalItems)
    if (resetOnTotalItemsChange) setCurrentPage(1)
    else if (currentPage > totalPages) setCurrentPage(totalPages)
  } else if (currentPage > totalPages) {
    setCurrentPage(totalPages)
  }

  const nextPage = React.useCallback(() => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
  }, [totalPages])

  const prevPage = React.useCallback(() => {
    setCurrentPage((prev) => Math.max(prev - 1, 1))
  }, [])

  const goToPage = React.useCallback(
    (page: number) => {
      const pageNumber = Math.max(1, Math.min(page, totalPages))
      setCurrentPage(pageNumber)
    },
    [totalPages]
  )

  const startIndex = (currentPage - 1) * safeItemsPerPage
  const endIndex = Math.min(startIndex + safeItemsPerPage, safeTotalItems)

  const { pageNumbers, hasPreviousEllipsis, hasNextEllipsis } =
    React.useMemo(() => {
      if (totalPages <= maxVisiblePages) {
        return {
          pageNumbers: Array.from({ length: totalPages }, (_, i) => i + 1),
          hasPreviousEllipsis: false,
          hasNextEllipsis: false,
        }
      }

      const half = Math.floor(maxVisiblePages / 2)
      let start = Math.max(1, currentPage - half)
      const end = Math.min(totalPages, start + maxVisiblePages - 1)

      if (end - start + 1 < maxVisiblePages) {
        start = Math.max(1, end - maxVisiblePages + 1)
      }

      const hasPrevious = start > 1
      const hasNext = end < totalPages

      return {
        pageNumbers: Array.from(
          { length: end - start + 1 },
          (_, i) => start + i
        ),
        hasPreviousEllipsis: hasPrevious,
        hasNextEllipsis: hasNext,
      }
    }, [currentPage, totalPages, maxVisiblePages])

  return {
    currentPage,
    totalPages,
    nextPage,
    prevPage,
    goToPage,
    startIndex,
    endIndex,
    pageNumbers,
    canPreviousPage: currentPage > 1,
    canNextPage: currentPage < totalPages,
    totalItems: safeTotalItems,
    hasPreviousEllipsis,
    hasNextEllipsis,
  }
}
