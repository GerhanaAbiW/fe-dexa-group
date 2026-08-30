import { z } from 'zod'

export const loginSchema = z.object({
  email: z.email('Masukkan alamat email yang valid.'),
  password: z.string().min(8, 'Password minimal 8 karakter.'),
  rememberMe: z.boolean(),
})

export const registerSchema = z.object({
  name: z.string().min(3, 'Nama minimal 3 karakter.'),
  email: z.email('Masukkan alamat email yang valid.'),
  position: z.string().min(2, 'Posisi minimal 2 karakter.'),
  phoneNumber: z.string(),
  password: z.string().min(8, 'Password minimal 8 karakter.'),
  confirmPassword: z.string(),
}).refine((value) => value.password === value.confirmPassword, {
  message: 'Konfirmasi password tidak sama.',
  path: ['confirmPassword'],
})
