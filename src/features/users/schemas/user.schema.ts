import { z } from 'zod'

export const updateProfileSchema = z.object({
  name: z.string().trim().min(3, 'Nama minimal 3 karakter.'),
  email: z.email('Masukkan alamat email yang valid.'),
  phoneNumber: z.string().trim().min(9, 'Nomor handphone tidak valid.'),
})

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Password saat ini wajib diisi.'),
  newPassword: z.string().min(8, 'Password baru minimal 8 karakter.'),
  confirmPassword: z.string().min(1, 'Konfirmasi password wajib diisi.'),
}).refine((value) => value.newPassword === value.confirmPassword, {
  message: 'Konfirmasi password tidak sama.',
  path: ['confirmPassword'],
})
