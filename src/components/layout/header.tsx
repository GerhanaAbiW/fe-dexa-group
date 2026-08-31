import { Menu } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../features/auth/hooks/use-auth'

export const Header = ({ onMenuClick }: { onMenuClick: () => void }) => {
  const { user } = useAuth()
  const initials = user?.name.split(' ').map((part) => part[0]).join('').slice(0, 2) ?? 'DG'
  return (
    <header className="sticky top-0 z-20 flex h-[70px] items-center border-b border-[#e9e9ed] bg-white/90 px-5 backdrop-blur-[14px] md:h-[82px] md:px-[34px]">
      <button className="mr-3 grid size-10 place-items-center rounded-xl border border-[#e7e8eb] bg-white p-0 text-[#65676f] md:hidden" type="button" aria-label="Buka menu" onClick={onMenuClick}><Menu size={22} /></button>
      <div className="flex flex-col gap-1"><strong className="font-display text-[13px] text-[#35363b] md:text-[15px]">Employee Portal</strong><span className="hidden text-[11px] text-[#a1a3aa] md:block">Human Resources Information System</span></div>
      <div className="ml-auto flex items-center gap-2 md:gap-4">
        <Link className="flex items-center gap-2.5 text-left text-[#777982] no-underline" to="/profile" aria-label="Buka profil"><span className="grid size-10 place-items-center overflow-hidden rounded-xl bg-linear-to-br from-[#c94239] to-[#9b1b16] text-xs font-extrabold text-white">{user?.avatarUrl ? <img className="size-full object-cover" src={user.avatarUrl} alt="" /> : initials}</span><span className="hidden flex-col gap-0.5 sm:flex"><strong className="font-display text-xs text-[#3a3b40]">{user?.name}</strong><small className="text-[10px] text-[#9a9ca3]">{user?.position}</small></span></Link>
      </div>
    </header>
  )
}
