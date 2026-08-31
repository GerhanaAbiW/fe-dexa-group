import { ArrowRight, CalendarCheck2, Clock3, LogIn, LogOut, TrendingUp } from 'lucide-react'
import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../../../components/ui/button'
import { formatDate, formatDuration, formatTime, toLocalDateKey } from '../../../lib/utils'
import { getErrorMessage } from '../../../types/api'
import { useAuth } from '../../auth/hooks/use-auth'
import { useOrders } from '../../orders/hooks/use-orders'

const getGreeting = (): string => {
  const hour = new Date().getHours()
  if (hour < 11) return 'pagi'
  if (hour < 15) return 'siang'
  if (hour < 18) return 'sore'
  return 'malam'
}

export const DashboardPage = () => {
  const { user } = useAuth()
  const firstName = user?.name.split(' ')[0] ?? 'Karyawan'
  const today = toLocalDateKey(new Date())
  const monthStart = `${today.slice(0, 8)}01`
  const { data, error, isLoading, isFetching, refetch } = useOrders({ from: monthStart, to: today, page: 1, limit: 100 })
  const records = useMemo(() => data?.records ?? [], [data?.records])

  const dashboardData = useMemo(() => {
    const attended = records.filter((record) => record.checkIn)
    const completed = records.filter((record) => record.checkIn && record.checkOut)
    const averageMinutes = attended.length
      ? Math.round(attended.reduce((total, record) => {
        const date = new Date(record.checkIn!)
        return total + date.getHours() * 60 + date.getMinutes()
      }, 0) / attended.length)
      : null
    const workedMinutes = completed.reduce((total, record) => total + Math.max(
      0,
      Math.round((new Date(record.checkOut!).getTime() - new Date(record.checkIn!).getTime()) / 60_000),
    ), 0)

    return {
      todayRecord: records.find((record) => record.date === today),
      latest: [...records].filter((record) => record.checkIn).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3),
      stats: [
        { label: 'Kehadiran bulan ini', value: `${attended.length} hari`, note: `${records.length} hari tercatat`, icon: CalendarCheck2, iconClass: 'bg-[#fff0ee] text-[#bc2c25]' },
        {
          label: 'Rata-rata masuk',
          value: averageMinutes === null ? '—' : `${String(Math.floor(averageMinutes / 60)).padStart(2, '0')}:${String(averageMinutes % 60).padStart(2, '0')}`,
          note: `${attended.length} presensi masuk`,
          icon: Clock3,
          iconClass: 'bg-[#edf6fc] text-[#3477a9]',
        },
        { label: 'Jam kerja', value: `${Math.floor(workedMinutes / 60)} jam`, note: `${completed.length} presensi selesai`, icon: TrendingUp, iconClass: 'bg-[#ebf8f1] text-[#28875c]' },
      ],
    }
  }, [records, today])

  const { todayRecord, latest, stats } = dashboardData

  return (
    <div className="flex flex-col gap-6">
      <header className="relative flex min-h-[184px] items-center overflow-hidden rounded-[20px] bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,.16),transparent_25%),linear-gradient(120deg,#ad201a,#84140f)] px-6 py-7 text-white shadow-[0_18px_38px_rgba(131,20,15,.17)] after:absolute after:-right-[75px] after:-bottom-40 after:size-[280px] after:rounded-full after:border-36 after:border-white/5 sm:min-h-[190px] sm:px-10 sm:py-8">
        <div className="relative z-1"><span className="text-xs font-semibold text-white/70">{formatDate(new Date(), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span><h1 className="font-display my-2 text-[clamp(27px,3vw,38px)] font-bold tracking-[-.04em]">Selamat {getGreeting()}, {firstName}!</h1><p className="m-0 text-sm text-white/70">Semoga hari Anda produktif dan menyenangkan.</p></div>
        <div className="absolute right-20 hidden size-[90px] rotate-8 place-items-center rounded-[25px] border border-white/15 bg-white/10 sm:grid"><CalendarCheck2 size={38} /></div>
      </header>

      {error ? <div className="flex items-center justify-between gap-3 rounded-[10px] bg-[#fff0ef] px-3.5 py-3 text-[13px] text-brand" role="alert"><span>{getErrorMessage(error)}</span><Button className="min-h-9 shrink-0 px-3 text-xs" type="button" variant="ghost" isLoading={isFetching} onClick={() => void refetch()}>Coba lagi</Button></div> : null}

      <section className="grid grid-cols-1 gap-[18px] lg:grid-cols-3" aria-busy={isLoading}>
        {stats.map(({ label, value, note, icon: Icon, iconClass }) => <article className="flex min-h-[98px] items-center gap-4 rounded-2xl border border-[#ebebee] bg-white p-[22px] shadow-[0_8px_25px_rgba(31,32,36,.035)] lg:min-h-[120px]" key={label}><div className={`grid size-[46px] shrink-0 place-items-center rounded-[13px] ${iconClass}`}><Icon size={22} /></div><div className="flex flex-col"><span className="text-[11px] text-[#93959c]">{label}</span><strong className="font-display my-1 text-[21px] text-[#2c2d32]">{isLoading ? '...' : value}</strong><small className="text-[10px] text-[#6f9882]">{isLoading ? 'Memuat dari server' : note}</small></div></article>)}
      </section>

      <div className="grid grid-cols-1 gap-[18px] lg:grid-cols-[1.15fr_.85fr]">
        <section className="rounded-[17px] border border-[#e9eaed] bg-white p-6 shadow-[0_9px_28px_rgba(31,32,36,.035)]">
          <div className="mb-6 flex items-start justify-between gap-5"><div><span className="text-[11px] text-[#999ba2]">Presensi hari ini</span><h2 className="font-display mt-1 mb-0 text-lg font-bold tracking-[-.02em] text-[#323338]">{formatDate(today, { weekday: 'long', day: 'numeric', month: 'long' })}</h2></div><span className="rounded-full bg-brand-soft px-2.5 py-2 text-[10px] font-bold text-[#a92721]">{todayRecord?.checkOut ? 'Selesai' : todayRecord?.checkIn ? 'Sudah masuk' : 'Belum absen'}</span></div>
          <div className="my-7 grid grid-cols-1 items-center gap-3 sm:grid-cols-[1fr_46px_1fr]"><div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-[#fff1ef] text-[#b52b24]"><LogIn size={19} /></span><p className="m-0 flex flex-col gap-1 text-[10px] text-[#96989f]">Jam masuk<strong className="font-display text-[15px] text-[#4b4c52]">{todayRecord?.checkIn ? formatTime(todayRecord.checkIn) : '-- : --'}</strong></p></div><i className="hidden h-px w-full bg-[#e7e8eb] sm:block" /><div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-[#fff1ef] text-[#b52b24]"><LogOut size={19} /></span><p className="m-0 flex flex-col gap-1 text-[10px] text-[#96989f]">Jam pulang<strong className="font-display text-[15px] text-[#4b4c52]">{todayRecord?.checkOut ? formatTime(todayRecord.checkOut) : '-- : --'}</strong></p></div></div>
          <Link className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-linear-to-br from-[#c82c22] to-[#a71d17] px-5 text-xs font-bold text-white no-underline shadow-[0_10px_24px_rgba(181,34,27,.22)]" to="/attendance">Lakukan presensi <ArrowRight size={18} /></Link>
        </section>

        <section className="rounded-[17px] border border-[#e9eaed] bg-white p-6 shadow-[0_9px_28px_rgba(31,32,36,.035)]">
          <div className="mb-6 flex items-start justify-between gap-5"><div><span className="text-[11px] text-[#999ba2]">Aktivitas terkini</span><h2 className="font-display mt-1 mb-0 text-lg font-bold tracking-[-.02em] text-[#323338]">Riwayat presensi</h2></div><Link className="text-[11px] font-bold text-brand no-underline" to="/summary">Lihat semua</Link></div>
          {latest.map((record) => <div className="grid grid-cols-[38px_1fr_auto] items-center gap-3 border-t border-[#f0f0f2] py-3" key={record.id}><span className="grid size-[34px] place-items-center rounded-[10px] bg-[#f2f5f8] text-[#6b7b8d]"><CalendarCheck2 size={18} /></span><p className="m-0 flex flex-col gap-1 text-[11px] font-semibold text-[#4c4d52]">{formatDate(record.date, { weekday: 'long', day: 'numeric', month: 'long' })}<small className="text-[9px] text-[#a0a2a8]">{record.checkIn ? formatTime(record.checkIn) : '—'} — {record.checkOut ? formatTime(record.checkOut) : '—'} · {formatDuration(record.checkIn, record.checkOut)}</small></p><strong className="font-display text-[10px] text-[#34805b]">{record.status === 'late' ? 'Terlambat' : 'Hadir'}</strong></div>)}
          {!isLoading && !error && latest.length === 0 ? <p className="m-0 py-7 text-center text-xs text-[#999ba2]">Belum ada riwayat presensi.</p> : null}
        </section>
      </div>
    </div>
  )
}
