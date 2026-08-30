import { BriefcaseBusiness, Mail, Phone } from 'lucide-react'
import type { EmployeeProfile } from '../types/user.types'

export const ProfileCard = ({ profile }: { profile: EmployeeProfile }) => {
  const initials = profile.name.split(' ').map((part) => part[0]).join('').slice(0, 2)
  return (
    <section className="overflow-hidden rounded-[17px] bg-[radial-gradient(circle_at_100%_0,#d95249,transparent_37%),linear-gradient(145deg,#a71f19,#76110e)] px-6 py-8 text-white shadow-[0_16px_35px_rgba(131,20,15,.16)] lg:grid lg:grid-cols-[auto_1fr] lg:gap-x-5 xl:block">
      <div className="grid size-[78px] place-items-center overflow-hidden rounded-[22px] border-[3px] border-white/50 bg-white/10 font-display text-2xl font-extrabold">{profile.avatarUrl ? <img className="size-full object-cover" src={profile.avatarUrl} alt={profile.name} /> : initials}</div>
      <div className="my-[18px] mb-7">
        <span className="text-[10px] text-white/60">{profile.employeeId}</span>
        <h2 className="font-display my-1 text-[21px] font-bold">{profile.name}</h2>
        <p className="m-0 text-xs text-white/70">{profile.position}</p>
      </div>
      <dl className="m-0 flex flex-col lg:col-span-2 lg:grid lg:grid-cols-2 lg:gap-x-5 xl:flex">
        <div className="border-t border-white/10 py-3"><dt className="flex items-center gap-2 text-[9px] text-white/55"><Mail size={18} /> Email</dt><dd className="mt-1 ml-6 text-[11px]">{profile.email}</dd></div>
        <div className="border-t border-white/10 py-3"><dt className="flex items-center gap-2 text-[9px] text-white/55"><Phone size={18} /> Nomor handphone</dt><dd className="mt-1 ml-6 text-[11px]">{profile.phone}</dd></div>
        <div className="border-t border-white/10 py-3"><dt className="flex items-center gap-2 text-[9px] text-white/55"><BriefcaseBusiness size={18} /> Posisi</dt><dd className="mt-1 ml-6 text-[11px]">{profile.position}</dd></div>
      </dl>
    </section>
  )
}
