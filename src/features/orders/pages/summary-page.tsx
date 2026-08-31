import { CalendarDays, Download } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { Pagination } from '../../../components/ui/pagination'
import { formatDate, formatDuration, formatTime, toLocalDateKey } from '../../../lib/utils'
import { getErrorMessage } from '../../../types/api'
import { useOrders } from '../hooks/use-orders'
import type { AttendanceStatus } from '../types/order.types'

const statusMeta = {
  present: { label: 'Hadir', className: 'bg-[#eaf7f0] text-[#28764f]' },
  late: { label: 'Terlambat', className: 'bg-[#fff4df] text-[#a86515]' },
  absent: { label: 'Tidak hadir', className: 'bg-[#eef2f6] text-[#596b82]' },
} as const

const PAGE_SIZE = 10

export const SummaryPage = () => {
  const today = toLocalDateKey(new Date())
  const monthStart = `${today.slice(0, 8)}01`
  const [status, setStatus] = useState<'all' | AttendanceStatus>('all')
  const [from, setFrom] = useState(monthStart)
  const [to, setTo] = useState(today)
  const [period, setPeriod] = useState({ from: monthStart, to: today })
  const [page, setPage] = useState(1)
  const { data, error, isLoading, isFetching, refetch } = useOrders(
    { ...period, page, limit: PAGE_SIZE },
    { refetchOnMount: 'always' },
  )
  const records = useMemo(() => data?.records ?? [], [data?.records])
  const pagination = data?.pagination
  const filtered = useMemo(
    () => status === 'all' ? records : records.filter((record) => record.status === status),
    [records, status],
  )

  const applyFilters = () => {
    if (page === 1 && period.from === from && period.to === to) {
      void refetch()
      return
    }
    setPage(1)
    setPeriod({ from, to })
  }

  const downloadReport = () => {
    const escape = (value: string) => `"${value.replaceAll('"', '""')}"`
    const rows = filtered.map((record) => [
      record.date,
      record.checkIn ? formatTime(record.checkIn) : '',
      record.checkOut ? formatTime(record.checkOut) : '',
      formatDuration(record.checkIn, record.checkOut),
      statusMeta[record.status].label,
    ].map(escape).join(','))
    const csv = ['Tanggal,Masuk,Pulang,Durasi,Status', ...rows].join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `rekap-presensi-${period.from}-${period.to}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex flex-col gap-6">
      <header className="flex min-h-[90px] flex-col items-start justify-between gap-5 sm:flex-row sm:items-center"><div><span className="text-[10px] font-extrabold tracking-[.11em] text-brand uppercase">Rekap data</span><h1 className="font-display my-1 text-[29px] font-bold tracking-[-.035em] text-[#292a2f]">Summary Absen</h1><p className="m-0 text-[13px] text-[#898b93]">Pantau riwayat kehadiran dan jam kerja Anda.</p></div><Button type="button" variant="secondary" disabled={!filtered.length} onClick={downloadReport}><Download size={18} /> Unduh laporan</Button></header>
      {error ? <div className="flex items-center justify-between gap-3 rounded-[10px] bg-[#fff0ef] px-3.5 py-3 text-[13px] text-brand" role="alert"><span>{getErrorMessage(error)}</span><Button className="min-h-9 shrink-0 px-3 text-xs" type="button" variant="ghost" isLoading={isFetching} onClick={() => void refetch()}>Coba lagi</Button></div> : null}
      <section className="overflow-hidden rounded-[17px] border border-[#e9eaed] bg-white shadow-[0_9px_28px_rgba(31,32,36,.035)]" aria-busy={isFetching}>
        <form className="grid grid-cols-1 items-end gap-3 border-b border-[#ececef] p-[22px] sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_auto]" onSubmit={(event) => { event.preventDefault(); applyFilters() }}>
          <label className="flex min-w-0 flex-col gap-2 text-sm font-semibold text-[#3d3e44]">
            Status kehadiran
            <select className="field h-[50px] w-full" value={status} onChange={(event) => setStatus(event.target.value as 'all' | AttendanceStatus)}>
              <option value="all">Semua status</option>
              <option value="present">Hadir</option>
              <option value="late">Terlambat</option>
              <option value="absent">Tidak hadir</option>
            </select>
          </label>
          <Input label="Dari tanggal" type="date" value={from} max={to} onChange={(event) => setFrom(event.target.value)} leadingIcon={<CalendarDays size={18} />} />
          <Input label="Sampai tanggal" type="date" value={to} min={from} max={today} onChange={(event) => setTo(event.target.value)} leadingIcon={<CalendarDays size={18} />} />
          <Button className="min-h-[50px]" type="submit" isLoading={isFetching}>Terapkan</Button>
        </form>
        <div className="overflow-x-auto"><table className="w-full border-collapse"><thead><tr>{['Tanggal','Masuk','Pulang','Durasi','Status'].map((header) => <th className="border-b border-[#eeeef1] bg-[#fbfbfc] px-[22px] py-4 text-left text-[10px] tracking-[.04em] whitespace-nowrap text-[#96989e] uppercase" key={header}>{header}</th>)}</tr></thead><tbody>{filtered.map((record) => <tr key={record.id}><td className="border-b border-[#eeeef1] px-[22px] py-4 text-xs whitespace-nowrap text-[#6c6e75]"><strong className="font-display text-[11px] text-[#44454b]">{formatDate(record.date, { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' })}</strong></td><td className="border-b border-[#eeeef1] px-[22px] py-4 text-xs whitespace-nowrap text-[#6c6e75]">{record.checkIn ? formatTime(record.checkIn) : '—'}</td><td className="border-b border-[#eeeef1] px-[22px] py-4 text-xs whitespace-nowrap text-[#6c6e75]">{record.checkOut ? formatTime(record.checkOut) : '—'}</td><td className="border-b border-[#eeeef1] px-[22px] py-4 text-xs whitespace-nowrap text-[#6c6e75]">{formatDuration(record.checkIn, record.checkOut)}</td><td className="border-b border-[#eeeef1] px-[22px] py-4 text-xs whitespace-nowrap text-[#6c6e75]"><span className={`inline-flex rounded-full px-2.5 py-1 text-[9px] font-bold ${statusMeta[record.status].className}`}>{statusMeta[record.status].label}</span></td></tr>)}</tbody></table></div>
        {!isLoading && !error && filtered.length === 0 ? <p className="m-0 px-6 py-10 text-center text-sm text-[#8b8d94]">Tidak ada data presensi pada periode ini.</p> : null}
        {pagination ? <Pagination page={pagination.page} totalPages={pagination.totalPages} totalItems={pagination.total} isLoading={isFetching} onPageChange={setPage} /> : null}
      </section>
    </div>
  )
}
