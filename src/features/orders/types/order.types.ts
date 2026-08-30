export type AttendanceStatus = 'present' | 'late' | 'absent'

export interface AttendanceRecord {
  id: string
  date: string
  checkIn: string | null
  checkOut: string | null
  status: AttendanceStatus
}
