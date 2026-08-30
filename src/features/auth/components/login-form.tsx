import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { getErrorMessage } from '../../../types/api'
import { useAuth } from '../hooks/use-auth'
import { loginSchema } from '../schemas/auth.schema'
import type { LoginPayload } from '../types/auth.types'

export const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const destination = (location.state as { from?: string } | null)?.from ?? '/dashboard'
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginPayload>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '', rememberMe: false },
  })

  const onSubmit = handleSubmit(async (payload) => {
    setServerError(null)
    try {
      await login(payload)
      navigate(destination, { replace: true })
    } catch (error) {
      setServerError(getErrorMessage(error, 'Login gagal. Silakan coba kembali.'))
    }
  })

  return (
    <form className="flex flex-col gap-[18px]" onSubmit={onSubmit} autoComplete="off" noValidate>
      {serverError ? <div className="rounded-[10px] bg-brand-soft px-3.5 py-3 text-[13px] text-[#9b1d17]" role="alert">{serverError}</div> : null}
      <Input
        label="Email perusahaan"
        type="email"
        autoComplete="off"
        placeholder="nama@dexagroup.com"
        leadingIcon={<Mail size={19} />}
        error={errors.email?.message}
        {...register('email')}
      />
      <Input
        label="Password"
        type={showPassword ? 'text' : 'password'}
        autoComplete="off"
        placeholder="Masukkan password"
        leadingIcon={<LockKeyhole size={19} />}
        trailingAction={
          <button type="button" aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'} onClick={() => setShowPassword((value) => !value)}>
            {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        }
        error={errors.password?.message}
        {...register('password')}
      />
      <div className="flex items-center gap-5">
        <label className="inline-flex cursor-pointer items-center gap-2 text-[13px] text-[#62646c]"><input className="size-4 accent-brand" type="checkbox" {...register('rememberMe')} /><span>Ingat saya</span></label>
      </div>
      <Button className="mt-1 w-full" type="submit" isLoading={isSubmitting}>Masuk ke portal</Button>
      <p className="mt-0 mb-0 text-center text-[13px] text-[#7b7d85]">Belum memiliki akun? <Link className="font-bold text-brand no-underline" to="/register">Daftar sekarang</Link></p>
    </form>
  )
}
