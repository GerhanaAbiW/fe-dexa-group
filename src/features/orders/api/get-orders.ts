import { attendancesControllerGetSummary } from '../../../services/generated/attendance/attendances/attendances'
import type { AttendancesControllerGetSummaryParams } from '../../../services/generated/attendance/models'
import type { AttendancePage, AttendanceRecord } from '../types/order.types'

const getStatus = (checkIn: string | null): AttendanceRecord['status'] => {
  if (!checkIn) return 'absent'
  const date = new Date(checkIn)
  const minutes = date.getHours() * 60 + date.getMinutes()
  return minutes > 8 * 60 ? 'late' : 'present'
}

export const getOrders = async (params?: AttendancesControllerGetSummaryParams): Promise<AttendancePage> => {
  const summary = await attendancesControllerGetSummary(params)
  return {
    records: summary.items.map((item) => ({
      id: item.date,
      date: item.date,
      checkIn: item.checkIn,
      checkOut: item.checkOut,
      status: getStatus(item.checkIn),
    })),
    pagination: summary.pagination,
  }
}
