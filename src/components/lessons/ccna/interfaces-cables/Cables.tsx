import clsx from 'clsx'
import { useState } from 'react'
import { VizFrame } from '@/components/shared/lesson/VizFrame'
import { DeviceSymbol, type SymbolKind } from '@/components/lessons/ccna/introduction/NetworkSymbols'

function Toggle<T extends string>({ value, options, onChange }: { value: T; options: { id: T; label: string }[]; onChange: (v: T) => void }) {
  return (
    <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-800">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          onClick={() => onChange(o.id)}
          aria-pressed={value === o.id}
          className={clsx(
            'rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
            value === o.id ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-white' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200',
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

// ─── Switch front panel: what an interface looks like and how Cisco names it ─────────────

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

// ─── RJ45 pinout: straight-through vs crossover ─────────────────────────────────────────

const WIRE = { orange: '#f97316', green: '#16a34a', blue: '#2563eb', brown: '#92400e' }
type Wire = { color: keyof typeof WIRE; striped: boolean }
// T568B, pins 1..8
const T568B: Wire[] = [
  { color: 'orange', striped: true }, { color: 'orange', striped: false },
  { color: 'green', striped: true }, { color: 'blue', striped: false },
  { color: 'blue', striped: true }, { color: 'green', striped: false },
  { color: 'brown', striped: true }, { color: 'brown', striped: false },
]
// 10/100 Mbps Ethernet only uses pins 1, 2 (one pair) and 3, 6 (another pair).
const USED = new Set([1, 2, 3, 6])
const CROSS: Record<number, number> = { 1: 3, 2: 6, 3: 1, 6: 2 }

export function CablePinout() {
  const [mode, setMode] = useState<'straight' | 'cross'>('straight')
  const pinY = (p: number) => 40 + (p - 1) * 32
  const L = 150
  const R = 470
  const rightDevice = mode === 'straight' ? 'Switch' : 'PC 2'
  // Which pins each end transmits on.
  const txLeft = new Set([1, 2])
  const txRight = mode === 'straight' ? new Set([3, 6]) : new Set([1, 2])

  const label = (p: number, tx: Set<number>) => (USED.has(p) ? (tx.has(p) ? 'TX' : 'RX') : '')

  return (
    <VizFrame title="Inside an Ethernet cable (10/100 Mbps)" hint="Switch the cable type">
      <div className="flex justify-center border-b border-slate-200 p-3 dark:border-slate-800">
        <Toggle value={mode} onChange={setMode} options={[{ id: 'straight', label: 'Straight-through' }, { id: 'cross', label: 'Crossover' }]} />
      </div>
      <div className="overflow-x-auto px-2 pt-2">
        <svg viewBox="0 0 620 310" className="mx-auto block w-full min-w-[480px] max-w-2xl">
          <text x={L - 40} y={20} textAnchor="middle" className="fill-slate-700 text-[14px] font-semibold dark:fill-slate-200">PC 1</text>
          <text x={R + 40} y={20} textAnchor="middle" className="fill-slate-700 text-[14px] font-semibold dark:fill-slate-200">{rightDevice}</text>
          {T568B.map((w, i) => {
            const p = i + 1
            const q = mode === 'cross' && CROSS[p] ? CROSS[p] : p
            const y1 = pinY(p)
            const y2 = pinY(q)
            const used = USED.has(p)
            const d = `M${L} ${y1} C${(L + R) / 2} ${y1}, ${(L + R) / 2} ${y2}, ${R} ${y2}`
            const lt = label(p, txLeft)
            const rt = label(q, txRight)
            return (
              <g key={p} opacity={used ? 1 : 0.3} className="transition-opacity">
                <path d={d} fill="none" stroke={WIRE[w.color]} strokeWidth={7} strokeLinecap="round" />
                {w.striped && <path d={d} fill="none" stroke="#fff" strokeWidth={7} strokeDasharray="7 7" />}
                <rect x={L - 26} y={y1 - 10} width={22} height={20} rx={3} className="fill-slate-200 dark:fill-slate-700" />
                <text x={L - 15} y={y1 + 4.5} textAnchor="middle" className="fill-slate-700 font-mono text-[12px] dark:fill-slate-200">{p}</text>
                <rect x={R + 4} y={y2 - 10} width={22} height={20} rx={3} className="fill-slate-200 dark:fill-slate-700" />
                <text x={R + 15} y={y2 + 4.5} textAnchor="middle" className="fill-slate-700 font-mono text-[12px] dark:fill-slate-200">{q}</text>
                {lt && <text x={L - 52} y={y1 + 4.5} textAnchor="middle" className={clsx('text-[12px] font-bold', lt === 'TX' ? 'fill-rose-500' : 'fill-sky-500')}>{lt}</text>}
                {rt && <text x={R + 52} y={y2 + 4.5} textAnchor="middle" className={clsx('text-[12px] font-bold', rt === 'TX' ? 'fill-rose-500' : 'fill-sky-500')}>{rt}</text>}
              </g>
            )
          })}
        </svg>
      </div>
      <div className="border-t border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-400">
        {mode === 'straight' ? (
          <>
            <b className="text-slate-900 dark:text-white">Straight-through:</b> pin 1 goes to pin 1, pin 2 to pin 2, and so on. It works because the PC sends (<span className="font-bold text-rose-500">TX</span>) on 1 and 2, and the switch
            listens (<span className="font-bold text-sky-500">RX</span>) on 1 and 2. Use it between <b>different</b> kinds of device.
          </>
        ) : (
          <>
            <b className="text-slate-900 dark:text-white">Crossover:</b> pins 1↔3 and 2↔6 swap. Both PCs send on 1 and 2, so the wires must cross to reach the other side's listening pins (3 and 6). Use it between
            the <b>same</b> kind of device.
          </>
        )}
      </div>
    </VizFrame>
  )
}

// ─── Which cable do I need? ─────────────────────────────────────────────────────────────

interface Dev {
  id: string
  kind: SymbolKind
  label: string
  // MDI devices transmit on pins 1,2; MDI-X devices (switches, hubs) on 3,6.
  group: 'mdi' | 'mdix'
}

const DEVICES: Dev[] = [
  { id: 'pc', kind: 'client', label: 'PC', group: 'mdi' },
  { id: 'server', kind: 'server', label: 'Server', group: 'mdi' },
  { id: 'router', kind: 'router', label: 'Router', group: 'mdi' },
  { id: 'firewall', kind: 'firewall', label: 'Firewall', group: 'mdi' },
  { id: 'switch', kind: 'switch', label: 'Switch', group: 'mdix' },
]

const pins = (d: Dev) => (d.group === 'mdi' ? '1 and 2' : '3 and 6')

export function CableChooser() {
  const [a, setA] = useState('pc')
  const [b, setB] = useState('switch')
  const da = DEVICES.find((d) => d.id === a)!
  const db = DEVICES.find((d) => d.id === b)!
  const cross = da.group === db.group

  const picker = (value: string, set: (v: string) => void, side: string) => (
    <div>
      <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">{side}</div>
      <div className="flex flex-wrap gap-2">
        {DEVICES.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => set(d.id)}
            aria-pressed={value === d.id}
            className={clsx(
              'flex flex-col items-center rounded-lg border px-2 py-1 transition-colors',
              value === d.id ? 'border-sky-500 bg-sky-50 dark:bg-sky-500/10' : 'border-slate-200 hover:border-slate-300 dark:border-slate-700 dark:hover:border-slate-600',
            )}
          >
            <DeviceSymbol kind={d.kind} size={44} />
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{d.label}</span>
          </button>
        ))}
      </div>
    </div>
  )

  return (
    <VizFrame title="Which copper cable do I need?" hint="Pick a device for each end">
      <div className="grid gap-5 p-4 sm:grid-cols-2">
        {picker(a, setA, 'End A')}
        {picker(b, setB, 'End B')}
      </div>
      <div className="flex flex-col items-center gap-3 border-t border-slate-200 bg-slate-50 px-4 py-4 sm:flex-row dark:border-slate-800 dark:bg-slate-950/50">
        <div className="flex items-center gap-2">
          <DeviceSymbol kind={da.kind} size={52} />
          <span className={clsx('h-1.5 w-16 rounded-full', cross ? 'bg-amber-500' : 'bg-emerald-500')} />
          <DeviceSymbol kind={db.kind} size={52} />
        </div>
        <div className="text-center sm:text-left">
          <div className={clsx('text-lg font-bold', cross ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400')}>
            {cross ? 'Crossover cable' : 'Straight-through cable'}
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            The {da.label} sends on pins {pins(da)} and the {db.label} sends on pins {pins(db)}.{' '}
            {cross ? 'Both send on the same pins, so the wires must cross.' : 'One sends where the other listens, so straight wires work.'}{' '}
            Modern ports with <b>Auto MDI-X</b> fix this for you, so either cable works.
          </p>
        </div>
      </div>
    </VizFrame>
  )
}

// ─── Fiber: single-mode vs multimode ────────────────────────────────────────────────────

export function FiberModes() {
  const [mode, setMode] = useState<'single' | 'multi'>('multi')
  const single = mode === 'single'
  const core = single ? 10 : 46 // drawn core height, px
  const top = 90 - core / 2
  const bottom = 90 + core / 2

  // Light zig-zags between core edges. Multimode has several paths ("modes") at different angles.
  const zigzag = (steps: number) => {
    const pts: string[] = []
    for (let i = 0; i <= steps; i++) pts.push(`${60 + (i * 500) / steps} ${i % 2 === 0 ? top + 2 : bottom - 2}`)
    return pts.join(' L')
  }
  const rays = single ? [`M60 90 L560 90`] : [`M60 90 L560 90`, `M${zigzag(4)}`, `M${zigzag(8)}`]
  const rayColors = ['#fde047', '#fb923c', '#f472b6']

  return (
    <VizFrame title="Light inside a fiber" hint="Compare the two fiber types">
      <div className="flex justify-center border-b border-slate-200 p-3 dark:border-slate-800">
        <Toggle value={mode} onChange={setMode} options={[{ id: 'multi', label: 'Multimode (MMF)' }, { id: 'single', label: 'Single-mode (SMF)' }]} />
      </div>
      <div className="overflow-x-auto px-2 py-2">
        <svg viewBox="0 0 620 180" className="mx-auto block w-full min-w-[460px] max-w-2xl">
          <rect x={40} y={40} width={540} height={100} rx={50} className="fill-slate-300 dark:fill-slate-700" />
          <rect x={40} y={52} width={540} height={76} rx={38} className="fill-sky-100 dark:fill-sky-950" />
          <rect x={40} y={top} width={540} height={core} className="fill-sky-300 transition-all duration-500 dark:fill-sky-700" />
          {rays.map((d, i) => (
            <path key={mode + i} d={d} fill="none" stroke={rayColors[i]} strokeWidth={2.5} strokeDasharray="14 10" strokeLinejoin="round">
              <animate attributeName="stroke-dashoffset" from="48" to="0" dur={`${0.6 + i * 0.25}s`} repeatCount="indefinite" />
            </path>
          ))}
          <text x={20} y={94} textAnchor="middle" className="fill-slate-500 text-[11px]">{single ? 'Laser' : 'LED/laser'}</text>
          <text x={310} y={30} textAnchor="middle" className="fill-slate-500 text-[11px]">Jacket / buffer</text>
          <text x={310} y={160} textAnchor="middle" className="fill-slate-500 text-[11px]">Cladding (bounces light back into the core)</text>
          <text x={590} y={94} className="fill-sky-700 text-[11px] font-semibold dark:fill-sky-300">Core</text>
        </svg>
      </div>
      <div className="border-t border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-400">
        {single ? (
          <>
            <b className="text-slate-900 dark:text-white">Single-mode:</b> a very thin core (about 9 µm). Light goes in one straight path, so the signal stays clean over <b>long distances</b> (many kilometres). Needs a laser, so the
            transceivers cost more.
          </>
        ) : (
          <>
            <b className="text-slate-900 dark:text-white">Multimode:</b> a wider core (50 or 62.5 µm). Light takes many paths ("modes") that arrive at slightly different times, which smears the signal. Good for <b>shorter distances</b>
            (hundreds of metres), cheaper transceivers.
          </>
        )}
      </div>
    </VizFrame>
  )
}
