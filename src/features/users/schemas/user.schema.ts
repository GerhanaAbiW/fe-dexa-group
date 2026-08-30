import { z } from 'zod'

export const updateProfileSchema = z.object({
  phone: z.string().min(9, 'Nomor handphone tidak valid.'),
  password: z.string().min(8, 'Password minimal 8 karakter.').optional().or(z.literal('')),
})
