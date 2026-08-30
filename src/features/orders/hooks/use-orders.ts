import { useQuery } from '@tanstack/react-query'
import type { AttendancesControllerGetSummaryParams } from '../../../services/generated/attendance/models'
import { getOrders } from '../api/get-orders'

export const useOrders = (params?: AttendancesControllerGetSummaryParams) => useQuery({
  queryKey: ['attendance-records', params ?? {}],
  queryFn: () => getOrders(params),
})
