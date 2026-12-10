import clsx from 'clsx'
import { useState } from 'react'
import { VizFrame } from '@/components/shared/lesson/VizFrame'
import { Tabs } from '@/components/shared/ui'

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
const USED_10_100 = new Set([1, 2, 3, 6])
// 1000BASE-T and 10GBASE-T use all 4 pairs, each in both directions at once.
const USED_ALL = new Set([1, 2, 3, 4, 5, 6, 7, 8])
const CROSS: Record<number, number> = { 1: 3, 2: 6, 3: 1, 6: 2 }

export function CablePinout() {
  const [mode, setMode] = useState<'straight' | 'cross' | 'gig'>('straight')
  const pinY = (p: number) => 40 + (p - 1) * 32
  const L = 150
  const R = 470
  const gig = mode === 'gig'
  const USED = gig ? USED_ALL : USED_10_100
  const rightDevice = mode === 'cross' ? 'PC 2' : 'Switch'
  // Which pins each end transmits on.
  const txLeft = new Set([1, 2])
  const txRight = mode === 'straight' ? new Set([3, 6]) : new Set([1, 2])

  const label = (p: number, tx: Set<number>) => (gig ? 'TX/RX' : USED.has(p) ? (tx.has(p) ? 'TX' : 'RX') : '')
  const labelClass = (t: string) => (t === 'TX' ? 'fill-rose-500' : t === 'RX' ? 'fill-sky-500' : 'fill-violet-500')

  return (
    <VizFrame title={gig ? 'Inside an Ethernet cable (1000BASE-T / 10GBASE-T)' : 'Inside an Ethernet cable (10/100 Mbps)'} hint="Switch the cable type">
      <div className="flex justify-center border-b border-slate-200 p-3 dark:border-slate-800">
        <Tabs value={mode} onChange={setMode} options={[{ value: 'straight', label: 'Straight-through' }, { value: 'cross', label: 'Crossover' }, { value: 'gig', label: '1 Gbps+ (4 pairs)' }]} />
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
                {lt && <text x={L - 52} y={y1 + 4.5} textAnchor="middle" className={clsx('text-[12px] font-bold', labelClass(lt))}>{lt}</text>}
                {rt && <text x={R + 52} y={y2 + 4.5} textAnchor="middle" className={clsx('text-[12px] font-bold', labelClass(rt))}>{rt}</text>}
              </g>
            )
          })}
        </svg>
      </div>
      <div className="border-t border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-400">
        {gig ? (
          <>
            <b className="text-slate-900 dark:text-white">1000BASE-T and 10GBASE-T:</b> all <b>4 pairs (8 wires)</b> are used, and every pair sends <i>and</i> receives at the same time (
            <span className="font-bold text-violet-500">TX/RX</span>). 10BASE-T and 100BASE-T only need <b>2 pairs (4 wires)</b>.
          </>
        ) : mode === 'straight' ? (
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
