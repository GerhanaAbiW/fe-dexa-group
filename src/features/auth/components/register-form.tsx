import { zodResolver } from '@hookform/resolvers/zod'
import { BriefcaseBusiness, Eye, EyeOff, LockKeyhole, Mail, Phone, UserRound } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { getErrorMessage } from '../../../types/api'
import { useAuth } from '../hooks/use-auth'
import { registerSchema } from '../schemas/auth.schema'
import type { RegisterPayload } from '../types/auth.types'

export const RegisterForm = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  const { register: registerUser } = useAuth()
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterPayload>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', position: '', phoneNumber: '', password: '', confirmPassword: '' },
  })

  const onSubmit = handleSubmit(async (payload) => {
    setServerError(null)
    try {
      await registerUser(payload)
      navigate('/dashboard', { replace: true })
    } catch (error) {
      setServerError(getErrorMessage(error, 'Pendaftaran gagal. Silakan coba kembali.'))
    }
  })

  const passwordAction = (
    <button type="button" aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'} onClick={() => setShowPassword((value) => !value)}>
      {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
    </button>
  )

  return (
    <form className="flex flex-col gap-[18px]" onSubmit={onSubmit} noValidate>
      {serverError ? <div className="rounded-[10px] bg-brand-soft px-3.5 py-3 text-[13px] text-[#9b1d17]" role="alert">{serverError}</div> : null}
      <Input label="Nama lengkap" placeholder="Nama sesuai data karyawan" leadingIcon={<UserRound size={19} />} error={errors.name?.message} {...register('name')} />
      <Input label="Email perusahaan" type="email" placeholder="nama@dexagroup.com" leadingIcon={<Mail size={19} />} error={errors.email?.message} {...register('email')} />
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <Input label="Posisi" placeholder="Contoh: Staff HR" leadingIcon={<BriefcaseBusiness size={19} />} error={errors.position?.message} {...register('position')} />
        <Input label="Nomor handphone" placeholder="Opsional" leadingIcon={<Phone size={19} />} error={errors.phoneNumber?.message} {...register('phoneNumber')} />
      </div>
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <Input label="Password" type={showPassword ? 'text' : 'password'} placeholder="Minimal 8 karakter" leadingIcon={<LockKeyhole size={19} />} trailingAction={passwordAction} error={errors.password?.message} {...register('password')} />
        <Input label="Ulangi password" type={showPassword ? 'text' : 'password'} placeholder="Ulangi password" leadingIcon={<LockKeyhole size={19} />} error={errors.confirmPassword?.message} {...register('confirmPassword')} />
      </div>
      <Button className="w-full" type="submit" isLoading={isSubmitting}>Buat akun</Button>
      <p className="mt-0 mb-0 text-center text-[13px] text-[#7b7d85]">Sudah memiliki akun? <Link className="font-bold text-brand no-underline" to="/login">Masuk</Link></p>
    </form>
  )
}
