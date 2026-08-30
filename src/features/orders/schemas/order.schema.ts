import { z } from 'zod'

export const attendanceFilterSchema = z.object({
  from: z.iso.date(),
  to: z.iso.date(),
})
