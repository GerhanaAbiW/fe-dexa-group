import { CalendarCheck2, ChartNoAxesColumnIncreasing, LayoutDashboard, LockKeyhole, LogOut, UserRound, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import dexaGroupImage from '../../assets/dexa-group.jpg'
import { useAuth } from '../../features/auth/hooks/use-auth'

interface SidebarProps {
  open: boolean
  onClose: () => void
}

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/profile', label: 'Profil Karyawan', icon: UserRound },
  { to: '/change-password', label: 'Ganti Password', icon: LockKeyhole },
  { to: '/attendance', label: 'Absen', icon: CalendarCheck2 },
  { to: '/summary', label: 'Summary Absen', icon: ChartNoAxesColumnIncreasing },
]

export const Sidebar = ({ open, onClose }: SidebarProps) => {
  const { logout } = useAuth()
  return (
    <>
      <button className={`${open ? 'fixed' : 'hidden'} inset-0 z-29 border-0 bg-black/35 backdrop-blur-[2px] md:hidden`} type="button" aria-label="Tutup menu" onClick={onClose} />
      <aside className={`fixed inset-y-0 left-0 z-30 flex w-[265px] flex-col border-r border-[#ececef] bg-white px-[18px] pt-[26px] pb-5 transition-transform duration-200 ${open ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
        <div className="flex h-[68px] items-center justify-between overflow-hidden"><img className="h-16 w-[150px] object-cover object-center" src={dexaGroupImage} alt="Dexa Group" /><button className="grid size-10 place-items-center rounded-xl border border-[#e7e8eb] bg-white p-0 text-[#65676f] md:hidden" type="button" aria-label="Tutup menu" onClick={onClose}><X size={21} /></button></div>
        <div className="mx-3 mt-6 mb-2 text-[10px] font-extrabold tracking-[.11em] text-[#adafb5] uppercase">Employee Portal</div>
        <nav className="flex flex-col gap-1">{navItems.map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} onClick={onClose} className={({ isActive }) => `relative flex min-h-12 items-center gap-3 rounded-xl px-3.5 text-sm font-semibold no-underline transition hover:bg-[#fff6f5] hover:text-brand ${isActive ? 'bg-brand-soft text-brand before:absolute before:-left-[18px] before:h-6 before:w-1 before:rounded-r-sm before:bg-brand' : 'text-[#6f7179]'}`}><Icon size={20} /><span>{label}</span></NavLink>)}</nav>
        <div className="mt-auto rounded-[14px] border border-[#f0dad7] bg-linear-to-br from-[#fff8f7] to-white p-4"><span className="text-xs font-extrabold text-[#a8241e]">Butuh bantuan?</span><p className="my-1.5 text-[11px] leading-normal text-[#888a91]">Hubungi tim People Operations jika Anda mengalami kendala.</p></div>
        <button className="mt-2.5 flex min-h-[45px] items-center gap-3 rounded-[10px] border-0 bg-transparent px-3 text-[13px] font-semibold text-[#7b7d84] hover:bg-[#fff6f5] hover:text-brand" type="button" onClick={logout}><LogOut size={20} /> Keluar dari akun</button>
      </aside>
    </>
  )
}
