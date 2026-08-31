import { CheckCircle2, Clock3, LogIn, LogOut, MapPin } from 'lucide-react'
import { useQueryClient } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { Button } from '../../../components/ui/button'
import { Modal } from '../../../components/ui/modal'
import { formatDate, formatTime, toLocalDateKey } from '../../../lib/utils'
import {
  attendancesControllerCheckIn,
  attendancesControllerCheckOut,
} from '../../../services/generated/attendance/attendances/attendances'
import { getErrorMessage } from '../../../types/api'
import { AttendanceCard } from '../components/attendance-card'
import { useOrders } from '../hooks/use-orders'

export const AttendancePage = () => {
  const [now, setNow] = useState(new Date())
  const [checkIn, setCheckIn] = useState<string | null>(null)
  const [checkOut, setCheckOut] = useState<string | null>(null)
  const [confirmation, setConfirmation] = useState<'in' | 'out' | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const queryClient = useQueryClient()
  const today = toLocalDateKey(now)
  const { data, error: loadError, isLoading, isFetching, refetch } = useOrders({ from: today, to: today, page: 1, limit: 1 })
  const todayRecord = data?.records.find((record) => record.date === today)
  const displayedCheckIn = checkIn ?? todayRecord?.checkIn ?? null
  const displayedCheckOut = checkOut ?? todayRecord?.checkOut ?? null

  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(interval)
  }, [])

  const confirmAttendance = async () => {
    if (!confirmation) return

    const attendanceType = confirmation
    setIsSaving(true)
    setErrorMessage(null)

    try {
      const recordedAt = new Date()
      const requestOptions = { headers: { 'idempotency-key': crypto.randomUUID() } }
      const payload = { occurredAt: recordedAt.toISOString() }
      const response = attendanceType === 'in'
        ? await attendancesControllerCheckIn(payload, requestOptions)
        : await attendancesControllerCheckOut(payload, requestOptions)

      if (attendanceType === 'in') setCheckIn(response.occurredAt)
      else setCheckOut(response.occurredAt)
      await queryClient.invalidateQueries({ queryKey: ['attendance-records'] })
    } catch (error) {
      setErrorMessage(getErrorMessage(error, 'Gagal mencatat presensi.'))
    } finally {
      setIsSaving(false)
      setConfirmation(null)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <header className="flex min-h-[90px] items-center"><div><span className="text-[10px] font-extrabold tracking-[.11em] text-brand uppercase">Presensi</span><h1 className="font-display my-1 text-[29px] font-bold tracking-[-.035em] text-[#292a2f]">Absen Hari Ini</h1><p className="m-0 text-[13px] text-[#898b93]">Catat waktu masuk dan pulang Anda dengan satu klik.</p></div></header>
      <section className="mx-auto w-full max-w-[710px] rounded-[22px] border border-[#e7e8eb] bg-white px-[18px] py-6 shadow-[0_18px_50px_rgba(31,31,35,.09)] sm:p-8">
        {errorMessage ? <div className="mb-4 rounded-[10px] bg-[#fff0ef] px-3.5 py-3 text-[13px] text-brand">{errorMessage}</div> : null}
        {loadError ? <div className="mb-4 flex items-center justify-between gap-3 rounded-[10px] bg-[#fff0ef] px-3.5 py-3 text-[13px] text-brand" role="alert"><span>{getErrorMessage(loadError)}</span><Button className="min-h-9 shrink-0 px-3 text-xs" type="button" variant="ghost" isLoading={isFetching} onClick={() => void refetch()}>Coba lagi</Button></div> : null}
        <div className="flex flex-col items-center px-0 pt-4 pb-8 text-center"><span className="text-[13px] text-[#8c8e96]">{formatDate(now, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span><strong className="font-display my-1 text-[clamp(42px,7vw,68px)] tracking-[-.055em] text-[#2b2c31]">{now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</strong><p className="m-0 flex items-center gap-1.5 text-[11px] text-[#a0a2a9]"><MapPin size={17} /> Jakarta, Indonesia</p></div>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2"><AttendanceCard label="Jam masuk" time={displayedCheckIn ? formatTime(displayedCheckIn) : null} accent /><AttendanceCard label="Jam pulang" time={displayedCheckOut ? formatTime(displayedCheckOut) : null} /></div>
        <div className="my-6 mb-[18px] grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <Button type="button" disabled={isLoading || Boolean(displayedCheckIn)} onClick={() => setConfirmation('in')}><LogIn size={19} /> Absen masuk</Button>
          <Button type="button" variant="secondary" disabled={isLoading || !displayedCheckIn || Boolean(displayedCheckOut)} onClick={() => setConfirmation('out')}><LogOut size={19} /> Absen pulang</Button>
        </div>
        <div className="flex items-center gap-3 rounded-xl bg-[#eef8f3] px-4 py-3 text-[#347b59]"><CheckCircle2 size={19} /><div className="flex flex-col gap-0.5"><strong className="font-display text-[11px]">Siap mencatat presensi</strong><span className="text-[9px] text-[#719383]">Waktu perangkat akan dikirim dan diverifikasi oleh server.</span></div></div>
      </section>
      <Modal open={confirmation !== null} title={`Konfirmasi absen ${confirmation === 'in' ? 'masuk' : 'pulang'}`} onClose={() => setConfirmation(null)}>
        <div className="flex flex-col items-center pt-6 text-center"><span className="grid size-[62px] place-items-center rounded-[18px] bg-brand-soft text-brand"><Clock3 size={28} /></span><p className="mt-[18px] mb-1 text-xs text-[#8d8f96]">Waktu yang akan tercatat</p><strong className="font-display text-[37px]">{now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</strong><div className="mt-6 grid w-full grid-cols-1 gap-3 sm:grid-cols-[1fr_1.4fr]"><Button type="button" variant="secondary" disabled={isSaving} onClick={() => setConfirmation(null)}>Batal</Button><Button type="button" isLoading={isSaving} onClick={() => void confirmAttendance()}>Ya, catat sekarang</Button></div></div>
      </Modal>
    </div>
  )
}
