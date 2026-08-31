import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { Camera, ImagePlus, Mail, Phone, Save, UserRound } from 'lucide-react'
import { useEffect, useRef, useState, type ChangeEvent } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { profileControllerUpdate } from '../../../services/generated/attendance/profile/profile'
import { getErrorMessage } from '../../../types/api'
import { useAuth } from '../../auth/hooks/use-auth'
import { mapEmployeeProfile } from '../api/get-profile'
import { ProfileCard } from '../components/profile-card'
import { useProfile } from '../hooks/use-profile'
import { updateProfileSchema } from '../schemas/user.schema'
import { prepareProfilePhoto, profilePhotoDataUrlToBlob } from '../utils/profile-photo'

interface ProfileFormValues {
  name: string
  email: string
  phoneNumber: string
}

const PHOTO_ACCEPT = 'image/jpeg,image/png,.jpg,.jpeg,.png'

export const ProfilePage = () => {
  const { data: profile, error, isLoading, isFetching, refetch } = useProfile()
  const [selectedPhoto, setSelectedPhoto] = useState('')
  const [photoError, setPhotoError] = useState('')
  const [saved, setSaved] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const uploadInputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)
  const { updateUser } = useAuth()
  const queryClient = useQueryClient()
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ProfileFormValues>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: { name: '', email: '', phoneNumber: '' },
  })
  const photoPreview = selectedPhoto || profile?.avatarUrl || ''

  useEffect(() => {
    if (!profile) return
    reset({
      name: profile.name,
      email: profile.email,
      phoneNumber: profile.phone === '-' ? '' : profile.phone,
    })
  }, [profile, reset])

  const selectPhoto = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    setPhotoError('')
    setSaved(false)
    try {
      const photo = await prepareProfilePhoto(file)
      setSelectedPhoto(photo)
    } catch (fileError) {
      setPhotoError(fileError instanceof Error ? fileError.message : 'Foto tidak dapat diproses.')
    }
  }

  const onSubmit = handleSubmit(async (values) => {
    setSaved(false)
    setServerError(null)
    setIsSaving(true)
    try {
      const response = await profileControllerUpdate({
        name: values.name.trim(),
        email: values.email.trim().toLowerCase(),
        phoneNumber: values.phoneNumber.trim(),
        ...(selectedPhoto ? { photo: profilePhotoDataUrlToBlob(selectedPhoto) } : {}),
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
        name: response.name,
        email: response.email,
        phoneNumber: response.phoneNumber ?? '',
      })
      setSelectedPhoto('')
      setSaved(true)
    } catch (submitError) {
      setServerError(getErrorMessage(submitError, 'Gagal memperbarui profil.'))
    } finally {
      setIsSaving(false)
    }
  })

  if (isLoading) return <div className="p-14 text-center text-[#888]">Memuat profil...</div>
  if (error || !profile) return <div className="flex items-center justify-between gap-3 rounded-[10px] bg-[#fff0ef] px-3.5 py-4 text-[13px] text-brand" role="alert"><span>{getErrorMessage(error, 'Profil tidak dapat dimuat.')}</span><Button className="min-h-9 shrink-0 px-3 text-xs" type="button" variant="ghost" isLoading={isFetching} onClick={() => void refetch()}>Coba lagi</Button></div>

  return (
    <div className="flex flex-col gap-6">
      <header className="flex min-h-[90px] items-center"><div><span className="text-[10px] font-extrabold tracking-[.11em] text-brand uppercase">Data personal</span><h1 className="font-display my-1 text-[29px] font-bold tracking-[-.035em] text-[#292a2f]">Profil Karyawan</h1><p className="m-0 text-[13px] text-[#898b93]">Kelola identitas, kontak, dan foto profil Anda.</p></div></header>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(280px,.7fr)_minmax(400px,1.3fr)]">
        <ProfileCard profile={{ ...profile, ...(photoPreview ? { avatarUrl: photoPreview } : {}) }} />
        <section className="rounded-[17px] border border-[#e9eaed] bg-white p-6 shadow-[0_9px_28px_rgba(31,32,36,.035)]">
          <div className="mb-6"><h2 className="font-display mb-1 text-lg font-bold tracking-[-.02em] text-[#323338]">Perbarui profil</h2><p className="m-0 text-[11px] text-[#999ba2]">Nama, email, nomor handphone, dan foto akan diperbarui melalui API profil.</p></div>
          {saved ? <div className="mb-4 rounded-[10px] bg-[#e9f8f0] px-3.5 py-3 text-[13px] text-[#176c41]">Perubahan profil berhasil disimpan.</div> : null}
          {serverError ? <div className="mb-4 rounded-[10px] bg-[#fff0ef] px-3.5 py-3 text-[13px] text-brand" role="alert">{serverError}</div> : null}
          <form className="grid gap-[17px]" onSubmit={onSubmit} noValidate>
            <div className="rounded-2xl border border-[#e7e8ec] bg-[#fafafb] p-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="grid size-24 shrink-0 place-items-center overflow-hidden rounded-2xl border-2 border-white bg-[#eceef2] text-xl font-extrabold text-[#777982] shadow-sm">
                  {photoPreview ? <img className="size-full object-cover" src={photoPreview} alt="Pratinjau foto profil" /> : <UserRound size={34} />}
                </div>
                <div className="min-w-0 flex-1">
                  <strong className="block text-sm text-[#3d3e44]">Foto profil</strong>
                  <p className="mt-1 mb-3 text-[11px] leading-5 text-[#92949b]">Pilih JPG, JPEG, atau PNG. Foto otomatis diperkecil sebelum disimpan.</p>
                  <div className="flex flex-wrap gap-2">
                    <Button className="min-h-10 px-3.5 text-xs" variant="secondary" type="button" onClick={() => uploadInputRef.current?.click()}><ImagePlus size={17} /> Unggah foto</Button>
                    <Button className="min-h-10 px-3.5 text-xs" variant="secondary" type="button" onClick={() => cameraInputRef.current?.click()}><Camera size={17} /> Ambil kamera</Button>
                  </div>
                  <input ref={uploadInputRef} className="sr-only" type="file" accept={PHOTO_ACCEPT} onChange={(event) => void selectPhoto(event)} />
                  <input ref={cameraInputRef} className="sr-only" type="file" accept={PHOTO_ACCEPT} capture="user" onChange={(event) => void selectPhoto(event)} />
                  {photoError ? <p className="mt-2 mb-0 text-xs text-brand" role="alert">{photoError}</p> : null}
                </div>
              </div>
            </div>
            <Input label="Nama lengkap" placeholder="Nama lengkap" leadingIcon={<UserRound size={18} />} error={errors.name?.message} {...register('name')} />
            <Input label="Email perusahaan" type="email" placeholder="nama@dexagroup.com" leadingIcon={<Mail size={18} />} error={errors.email?.message} {...register('email')} />
            <Input label="Nomor handphone" type="tel" placeholder="Contoh: 081234567890" leadingIcon={<Phone size={18} />} error={errors.phoneNumber?.message} {...register('phoneNumber')} />
            <Button className="mt-1 justify-self-start" type="submit" isLoading={isSaving}><Save size={18} /> Simpan profil</Button>
          </form>
        </section>
      </div>
    </div>
  )
}
