import { Clock3 } from 'lucide-react'

interface AttendanceCardProps {
  label: string
  time: string | null
  accent?: boolean
}

export const AttendanceCard = ({ label, time, accent = false }: AttendanceCardProps) => (
  <div className={`flex items-center gap-3.5 rounded-[14px] border p-5 ${accent ? 'border-[#f0d3d0] bg-[#fff7f6]' : 'border-[#e8e9ec] bg-[#fafbfc]'}`}>
    <span className={`grid size-10 place-items-center rounded-xl bg-white ${accent ? 'text-brand' : 'text-[#777b83]'}`}><Clock3 size={21} /></span><p className="m-0 flex flex-col gap-1 text-[10px] text-[#989aa2]">{label}<strong className="font-display text-lg text-[#393a40]">{time ?? '-- : --'}</strong></p>
  </div>
)
