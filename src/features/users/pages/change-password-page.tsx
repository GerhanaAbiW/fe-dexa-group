import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff, KeyRound, LockKeyhole, Save, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { profileControllerUpdatePassword } from '../../../services/generated/attendance/profile/profile'
import { getErrorMessage } from '../../../types/api'
import { changePasswordSchema } from '../schemas/user.schema'

interface ChangePasswordFormValues {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

export const ChangePasswordPage = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [saved, setSaved] = useState(false)
  const [serverError, setServerError] = useState('')
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: { currentPassword: '', newPassword: '', confirmPassword: '' },
  })

  const onSubmit = handleSubmit(async (values) => {
    setSaved(false)
    setServerError('')
    try {
      await profileControllerUpdatePassword({
        oldPassword: values.currentPassword,
        newPassword: values.newPassword,
        confirmPassword: values.confirmPassword,
      })
      reset()
      setSaved(true)
    } catch (submitError) {
      setServerError(getErrorMessage(submitError, 'Password gagal diperbarui.'))
    }
  })

  const visibilityAction = (
    <button type="button" aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'} onClick={() => setShowPassword((value) => !value)}>
      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
    </button>
  )

  return (
    <div className="flex flex-col gap-6">
      <header className="flex min-h-[90px] items-center"><div><span className="text-[10px] font-extrabold tracking-[.11em] text-brand uppercase">Keamanan akun</span><h1 className="font-display my-1 text-[29px] font-bold tracking-[-.035em] text-[#292a2f]">Ganti Password</h1><p className="m-0 text-[13px] text-[#898b93]">Perbarui password akun secara berkala untuk menjaga keamanan.</p></div></header>
      <div className="grid gap-5 lg:grid-cols-[.7fr_1.3fr]">
        <aside className="rounded-[17px] bg-[radial-gradient(circle_at_100%_0,#d95249,transparent_37%),linear-gradient(145deg,#a71f19,#76110e)] p-7 text-white shadow-[0_16px_35px_rgba(131,20,15,.16)]">
          <span className="grid size-13 place-items-center rounded-2xl border border-white/25 bg-white/10"><ShieldCheck size={25} /></span>
          <h2 className="font-display mt-6 mb-2 text-xl font-bold">Jaga akun Anda</h2>
          <p className="m-0 text-xs leading-6 text-white/70">Gunakan minimal 8 karakter dan hindari memakai password yang sama dengan akun lain.</p>
        </aside>
        <section className="rounded-[17px] border border-[#e9eaed] bg-white p-6 shadow-[0_9px_28px_rgba(31,32,36,.035)]">
          <div className="mb-6"><h2 className="font-display mb-1 text-lg font-bold tracking-[-.02em] text-[#323338]">Form perubahan password</h2><p className="m-0 text-[11px] text-[#999ba2]">Masukkan password saat ini untuk memverifikasi perubahan.</p></div>
          {saved ? <div className="mb-4 rounded-[10px] bg-[#e9f8f0] px-3.5 py-3 text-[13px] text-[#176c41]">Password berhasil diperbarui.</div> : null}
          {serverError ? <div className="mb-4 rounded-[10px] bg-[#fff0ef] px-3.5 py-3 text-[13px] text-brand" role="alert">{serverError}</div> : null}
          <form className="grid gap-[17px]" onSubmit={onSubmit} noValidate>
            <Input label="Password saat ini" type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Masukkan password saat ini" leadingIcon={<LockKeyhole size={18} />} trailingAction={visibilityAction} error={errors.currentPassword?.message} {...register('currentPassword')} />
            <Input label="Password baru" type={showPassword ? 'text' : 'password'} autoComplete="new-password" placeholder="Minimal 8 karakter" leadingIcon={<KeyRound size={18} />} error={errors.newPassword?.message} {...register('newPassword')} />
            <Input label="Konfirmasi password baru" type={showPassword ? 'text' : 'password'} autoComplete="new-password" placeholder="Ulangi password baru" leadingIcon={<KeyRound size={18} />} error={errors.confirmPassword?.message} {...register('confirmPassword')} />
            <Button className="mt-1 justify-self-start" type="submit" isLoading={isSubmitting}><Save size={18} /> Simpan password</Button>
          </form>
        </section>
      </div>
    </div>
  )
}
