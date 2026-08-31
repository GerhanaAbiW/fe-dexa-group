import { useQuery } from '@tanstack/react-query'
import type { AttendancesControllerGetSummaryParams } from '../../../services/generated/attendance/models'
import { getOrders } from '../api/get-orders'

interface UseOrdersOptions {
  refetchOnMount?: boolean | 'always'
}

export const useOrders = (params?: AttendancesControllerGetSummaryParams, options?: UseOrdersOptions) => useQuery({
  queryKey: ['attendance-records', params ?? {}],
  queryFn: () => getOrders(params),
  placeholderData: (previousData) => previousData,
  ...options,
})
