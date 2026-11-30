import clsx from 'clsx'
import { useState } from 'react'
import { VizFrame } from '@/components/shared/lesson/VizFrame'

interface Port {
  id: string
  name: string
  kind: 'rj45' | 'sfp' | 'console'
  info: string
}

const RJ45_PORTS: Port[] = Array.from({ length: 8 }, (_, i) => ({
  id: `g${i + 1}`,
  name: `GigabitEthernet1/0/${i + 1}`,
  kind: 'rj45',
  info: 'A copper RJ45 port. Plug in a UTP cable to a PC, printer, phone or another switch. Max 100 m of cable.',
}))
const SFP_PORTS: Port[] = [1, 2].map((n) => ({
  id: `sfp${n}`,
  name: `GigabitEthernet1/1/${n}`,
  kind: 'sfp',
  info: 'An SFP slot. You slide in a small transceiver module, then plug in a fiber (or copper) cable. Often used to uplink to another switch far away.',
}))
const CONSOLE: Port = {
  id: 'con',
  name: 'Console',
  kind: 'console',
  info: 'Not a network interface. Used to plug in a laptop with a console cable and configure the switch the first time (no IP address needed).',
}

export function SwitchPanel() {
  const [active, setActive] = useState<Port>(RJ45_PORTS[0])
  const parts = active.name.match(/^([A-Za-z]+)(\d+)\/(\d+)\/(\d+)$/)

  const portBtn = (p: Port) => {
    const on = p.id === active.id
    return (
      <button
        key={p.id}
        type="button"
        onClick={() => setActive(p)}
        aria-label={p.name}
        aria-pressed={on}
        className={clsx(
          'group flex flex-col items-center gap-1 rounded-md p-1 transition-colors',
          on ? 'bg-sky-500/25 ring-2 ring-sky-400' : 'hover:bg-white/10',
        )}
      >
        {p.kind === 'rj45' && (
          <span className="relative block h-7 w-8 rounded-sm bg-slate-950 ring-1 ring-slate-500">
            <span className="absolute bottom-0 left-1/2 h-2 w-3 -translate-x-1/2 rounded-t-sm bg-slate-700" />
            <span className="absolute left-1 right-1 top-1 flex justify-between">
              {Array.from({ length: 8 }, (_, i) => <span key={i} className="h-1.5 w-px bg-amber-400/80" />)}
            </span>
          </span>
        )}
        {p.kind === 'sfp' && <span className="block h-5 w-10 rounded-sm bg-slate-950 ring-1 ring-slate-500" />}
        {p.kind === 'console' && <span className="block h-7 w-8 rounded-sm bg-sky-900 ring-1 ring-sky-400" />}
        <span className="font-mono text-[10px] text-slate-300">{p.kind === 'console' ? 'CON' : p.name.split('/').pop()}</span>
      </button>
    )
  }

  return (
    <VizFrame title="Front of a switch: every port is an interface" hint="Click a port">
      <div className="overflow-x-auto p-4">
        <div className="mx-auto flex w-max items-center gap-6 rounded-xl bg-gradient-to-b from-slate-700 to-slate-800 px-5 py-4 shadow-inner">
          <div className="flex flex-col items-start">
            <span className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400">10/100/1000 copper</span>
            <div className="grid grid-cols-4 gap-1">{RJ45_PORTS.map(portBtn)}</div>
          </div>
          <div className="flex flex-col items-start">
            <span className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400">SFP uplinks</span>
            <div className="flex flex-col gap-1">{SFP_PORTS.map(portBtn)}</div>
          </div>
          <div className="flex flex-col items-start">
            <span className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400">Mgmt</span>
            {portBtn(CONSOLE)}
          </div>
        </div>
      </div>
      <div className="border-t border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/50">
        <div className="font-mono text-base font-semibold text-slate-900 dark:text-white">{active.name}</div>
        {parts && (
          <div className="mt-1 flex flex-wrap gap-2 text-xs">
            <span className="rounded bg-sky-100 px-2 py-0.5 text-sky-800 dark:bg-sky-500/15 dark:text-sky-200">{parts[1]} = type / speed</span>
            <span className="rounded bg-emerald-100 px-2 py-0.5 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-200">{parts[2]} = switch number</span>
            <span className="rounded bg-amber-100 px-2 py-0.5 text-amber-800 dark:bg-amber-500/15 dark:text-amber-200">{parts[3]} = module (slot)</span>
            <span className="rounded bg-pink-100 px-2 py-0.5 text-pink-800 dark:bg-pink-500/15 dark:text-pink-200">{parts[4]} = port</span>
          </div>
        )}
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{active.info}</p>
      </div>
    </VizFrame>
  )
}
