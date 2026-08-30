import { useQuery } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import dexaGroupImage from '../../../assets/dexa-group.jpg'
import anniversaryLogo from '../../../assets/logo-hut-56-id.svg'
import { healthControllerCheck as checkAttendanceHealth } from '../../../services/generated/attendance/health/health'
import { healthControllerCheck as checkMonitoringHealth } from '../../../services/generated/monitoring/health/health'
import { getErrorMessage } from '../../../types/api'

interface AuthShellProps {
  eyebrow: string
  title: string
  description: string
  children: ReactNode
  checkMonitoring?: boolean
}

export const AuthShell = ({ eyebrow, title, description, children, checkMonitoring = false }: AuthShellProps) => {
  const { error, isLoading } = useQuery({
    queryKey: ['backend-health', checkMonitoring],
    queryFn: async () => {
      await checkAttendanceHealth()
      if (checkMonitoring) await checkMonitoringHealth()
      return true
    },
    retry: false,
    refetchInterval: 30_000,
  })

  return (
  <main className="min-h-svh bg-white md:grid md:grid-cols-[minmax(390px,.85fr)_minmax(480px,1.15fr)] lg:grid-cols-[minmax(430px,1.02fr)_minmax(500px,.98fr)]">
    <section className="relative min-h-[230px] overflow-hidden bg-[radial-gradient(circle_at_18%_18%,#d94a42_0,transparent_30%),linear-gradient(145deg,#ac1e18_8%,#81100c_92%)] p-5 text-white after:absolute after:inset-0 after:opacity-[.13] after:[background-image:linear-gradient(rgba(255,255,255,.25)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.25)_1px,transparent_1px)] after:[background-size:54px_54px] md:min-h-svh md:p-9 lg:p-12" aria-label="Dexa Group">
      <div className="absolute -right-40 -top-24 z-1 size-[380px] rounded-full border border-white/10" />
      <div className="absolute -bottom-[340px] -left-[360px] z-1 size-[620px] rounded-full border border-white/10" />
      <div className="relative z-2 mx-auto flex h-[186px] min-h-[186px] w-full max-w-[560px] flex-col max-[560px]:h-[186px] min-[561px]:h-[229px] min-[561px]:min-h-[229px] md:h-[calc(100svh-72px)] md:min-h-[660px] lg:h-[calc(100svh-96px)]">
        <span className="hidden self-start rounded-full border border-white/20 bg-white/10 px-3 py-2 text-xs font-bold tracking-[.08em] uppercase backdrop-blur-md md:inline-flex">Employee Workspace</span>
        <div className="mx-auto mt-auto mb-3 h-[95px] w-[88%] overflow-hidden rounded-[18px] bg-white shadow-[0_32px_70px_rgba(67,0,0,.27)] min-[561px]:h-[120px] md:mx-0 md:mb-9 md:h-[202px] md:w-full md:-rotate-2 md:rounded-[26px]">
          <img className="block size-full object-contain" src={dexaGroupImage} alt="Dexa Group" />
        </div>
        <div className="text-center md:text-left">
          <h2 className="font-display text-xl leading-[1.08] font-bold tracking-[-.045em] min-[561px]:text-2xl md:mb-3 md:text-[clamp(32px,3.2vw,50px)]">Terhubung. Produktif.<br />Bertumbuh bersama.</h2>
          <p className="hidden w-[88%] text-base leading-relaxed text-white/70 md:block">Satu ruang kerja untuk presensi dan aktivitas harian Anda.</p>
        </div>
        <div className="mt-auto hidden items-center gap-2 text-xs text-white/70 md:flex"><span className={`size-2 rounded-full ${error ? 'bg-[#ffb0aa]' : isLoading ? 'bg-[#ffd37c]' : 'bg-[#79e8a6] shadow-[0_0_0_5px_rgba(121,232,166,.14)]'}`} /> {error ? 'Backend tidak terhubung' : isLoading ? 'Memeriksa layanan...' : 'Sistem operasional normal'}</div>
      </div>
    </section>

    <section className="-mt-3 grid min-h-0 place-items-center rounded-t-[18px] bg-white px-5 py-8 md:mt-0 md:min-h-svh md:rounded-none md:px-[7vw] md:py-10">
      <div className="w-full max-w-[456px]">
        <img className="mb-5 block h-[54px] w-[135px] object-contain object-left min-[561px]:mb-7 min-[561px]:h-[65px] min-[561px]:w-40 md:mb-14 md:h-[75px] md:w-[190px]" src={anniversaryLogo} alt="56 tahun Dexa Group untuk Indonesia" />
        <div className="mb-7">
          <span className="mb-2 inline-block text-xs font-extrabold tracking-[.1em] text-brand uppercase">{eyebrow}</span>
          <h1 className="font-display mb-2 text-[clamp(29px,3vw,39px)] leading-[1.15] font-bold tracking-[-.04em] text-[#202126]">{title}</h1>
          <p className="mb-0 leading-relaxed text-[#7b7d85]">{description}</p>
        </div>
        {error ? <div className="mb-5 rounded-[10px] bg-[#fff0ef] px-3.5 py-3 text-[13px] text-[#9b1d17]" role="alert">{getErrorMessage(error)}</div> : null}
        {children}
        <p className="mt-10 mb-0 text-center text-[11px] text-[#a5a6ac]">© {new Date().getFullYear()} Dexa Group · Employee Portal</p>
      </div>
    </section>
  </main>
  )
}
