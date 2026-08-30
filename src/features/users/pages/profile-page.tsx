import { useQueryClient } from '@tanstack/react-query'
import { Save } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { profileControllerUpdate } from '../../../services/generated/attendance/profile/profile'
import { getErrorMessage } from '../../../types/api'
import { useAuth } from '../../auth/hooks/use-auth'
import { mapEmployeeProfile } from '../api/get-profile'
import { ProfileCard } from '../components/profile-card'
import { useProfile } from '../hooks/use-profile'

interface ProfileFormValues {
  phoneNumber: string
  photoUrl: string
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

export const ProfilePage = () => {
  const { data: profile, error, isLoading, refetch } = useProfile()
  const [saved, setSaved] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const { updateUser } = useAuth()
  const queryClient = useQueryClient()
  const { register, handleSubmit, reset, setError, formState: { errors } } = useForm<ProfileFormValues>({
    defaultValues: { phoneNumber: '', photoUrl: '', currentPassword: '', newPassword: '', confirmPassword: '' },
  })

  useEffect(() => {
    if (!profile) return
    reset({
      phoneNumber: profile.phone === '-' ? '' : profile.phone,
      photoUrl: profile.avatarUrl ?? '',
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    })
  }, [profile, reset])

  const onSubmit = handleSubmit(async (values) => {
    setSaved(false)
    setServerError(null)
    if (values.newPassword && values.newPassword.length < 8) {
      setError('newPassword', { message: 'Password baru minimal 8 karakter.' })
      return
    }
    if (values.newPassword && !values.currentPassword) {
      setError('currentPassword', { message: 'Password saat ini wajib diisi.' })
      return
    }
    if (values.newPassword !== values.confirmPassword) {
      setError('confirmPassword', { message: 'Konfirmasi password tidak sama.' })
      return
    }

    setIsSaving(true)
    try {
      const response = await profileControllerUpdate({
        phoneNumber: values.phoneNumber.trim(),
        ...(values.photoUrl.trim() ? { photoUrl: values.photoUrl.trim() } : {}),
        ...(values.newPassword ? {
          currentPassword: values.currentPassword,
          newPassword: values.newPassword,
        } : {}),
      })
      const updatedProfile = mapEmployeeProfile(response)
      queryClient.setQueryData(['profile'], updatedProfile)
      updateUser({
        id: response.id,
        name: response.name,
        email: response.email,
        position: response.position,
        phone: response.phoneNumber ?? '-',
        role: 'employee',
        ...(response.photoUrl ? { avatarUrl: response.photoUrl } : {}),
      })
      reset({
        phoneNumber: response.phoneNumber ?? '',
        photoUrl: response.photoUrl ?? '',
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      })
      setSaved(true)
    } catch (submitError) {
      setServerError(getErrorMessage(submitError, 'Gagal memperbarui profil.'))
    } finally {
      setIsSaving(false)
    }
  })

  if (isLoading) return <div className="p-14 text-center text-[#888]">Memuat profil...</div>
  if (error || !profile) return <div className="rounded-[10px] bg-[#fff0ef] px-3.5 py-4 text-[13px] text-brand" role="alert">{getErrorMessage(error, 'Profil tidak dapat dimuat.')} <button className="ml-2 border-0 bg-transparent p-0 font-bold text-inherit underline" type="button" onClick={() => void refetch()}>Coba lagi</button></div>

  return (
    <div className="flex flex-col gap-6">
      <header className="flex min-h-[90px] items-center"><div><span className="text-[10px] font-extrabold tracking-[.11em] text-brand uppercase">Data personal</span><h1 className="font-display my-1 text-[29px] font-bold tracking-[-.035em] text-[#292a2f]">Profil Karyawan</h1><p className="m-0 text-[13px] text-[#898b93]">Kelola informasi kontak dan keamanan akun Anda.</p></div></header>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(280px,.7fr)_minmax(400px,1.3fr)]">
        <ProfileCard profile={profile} />
        <section className="rounded-[17px] border border-[#e9eaed] bg-white p-6 shadow-[0_9px_28px_rgba(31,32,36,.035)]">
          <div className="mb-6"><h2 className="font-display mb-1 text-lg font-bold tracking-[-.02em] text-[#323338]">Perbarui profil</h2><p className="m-0 text-[11px] text-[#999ba2]">Nomor handphone, foto, dan password akan diperbarui melalui API profil.</p></div>
          {saved ? <div className="mb-4 rounded-[10px] bg-[#e9f8f0] px-3.5 py-3 text-[13px] text-[#176c41]">Perubahan profil berhasil disimpan.</div> : null}
          {serverError ? <div className="mb-4 rounded-[10px] bg-[#fff0ef] px-3.5 py-3 text-[13px] text-brand" role="alert">{serverError}</div> : null}
          <form className="grid gap-[17px]" onSubmit={onSubmit} noValidate>
            <Input label="Nomor handphone" placeholder="Contoh: 081234567890" error={errors.phoneNumber?.message} {...register('phoneNumber')} />
            <Input label="URL foto profil" type="url" placeholder="https://..." error={errors.photoUrl?.message} {...register('photoUrl')} />
            <Input label="Password saat ini" type="password" autoComplete="current-password" placeholder="Wajib untuk mengubah password" error={errors.currentPassword?.message} {...register('currentPassword')} />
            <Input label="Password baru" type="password" autoComplete="new-password" placeholder="Kosongkan bila tidak diubah" error={errors.newPassword?.message} {...register('newPassword')} />
            <Input label="Konfirmasi password" type="password" autoComplete="new-password" placeholder="Ulangi password baru" error={errors.confirmPassword?.message} {...register('confirmPassword')} />
            <Button className="mt-1 justify-self-start" type="submit" isLoading={isSaving}><Save size={18} /> Simpan perubahan</Button>
          </form>
        </section>
      </div>
    </div>
  )
}
