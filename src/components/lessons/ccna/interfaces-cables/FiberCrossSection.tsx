import clsx from 'clsx'
import { useState } from 'react'
import { VizFrame } from '@/components/shared/lesson/VizFrame'

const LAYERS = [
  { n: 1, name: 'Core', r: 18, fill: 'fill-sky-300 dark:fill-sky-500', info: 'The fiber glass core itself. The light travels through here.' },
  { n: 2, name: 'Cladding', r: 42, fill: 'fill-sky-100 dark:fill-sky-900', info: 'A layer of glass around the core that reflects the light back into the core, so it does not escape.' },
  { n: 3, name: 'Buffer', r: 64, fill: 'fill-slate-300 dark:fill-slate-600', info: 'A protective coating (buffer) that shields the thin glass from damage and bending.' },
  { n: 4, name: 'Jacket', r: 86, fill: 'fill-amber-400 dark:fill-amber-600', info: 'The outer jacket of the cable. Its colour often shows the fiber type (e.g. yellow = single-mode, aqua/orange = multimode).' },
]

export function FiberCrossSection() {
  const [sel, setSel] = useState(1)
  const cx = 110
  const cy = 110

  return (
    <VizFrame title="Inside a fiber cable" hint="Click a layer or a number">
      <div className="grid items-center gap-4 border-b border-slate-200 p-4 sm:grid-cols-[220px_1fr] dark:border-slate-800">
        <svg viewBox="0 0 220 220" className="mx-auto block w-full max-w-[220px]">
          {[...LAYERS].reverse().map((l) => (
            <circle
              key={l.n}
              cx={cx}
              cy={cy}
              r={l.r}
              onClick={() => setSel(l.n)}
              className={clsx(l.fill, 'cursor-pointer stroke-white transition-opacity dark:stroke-slate-900')}
              strokeWidth={2}
              opacity={sel === l.n ? 1 : 0.45}
            />
          ))}
          {/* glow of light in the core */}
          <circle cx={cx} cy={cy} r={6} className="pointer-events-none fill-yellow-200">
            <animate attributeName="opacity" values="0.4;1;0.4" dur="1.4s" repeatCount="indefinite" />
          </circle>
          {LAYERS.map((l) => {
            const r = l.n === 1 ? 0 : (l.r + LAYERS[l.n - 2].r) / 2
            const a = (-50 + l.n * 30) * (Math.PI / 180)
            const x = cx + r * Math.cos(a)
            const y = cy + r * Math.sin(a)
            return (
              <g key={l.n} className="pointer-events-none">
                <circle cx={x} cy={y} r={9} className={sel === l.n ? 'fill-slate-900 dark:fill-white' : 'fill-white/80 dark:fill-slate-900/80'} />
                <text x={x} y={y + 4} textAnchor="middle" className={clsx('text-[11px] font-bold', sel === l.n ? 'fill-white dark:fill-slate-900' : 'fill-slate-700 dark:fill-slate-200')}>
                  {l.n}
                </text>
              </g>
            )
          })}
        </svg>
        <div className="flex flex-col gap-2">
          {LAYERS.map((l) => (
            <button
              key={l.n}
              type="button"
              onClick={() => setSel(l.n)}
              aria-pressed={sel === l.n}
              className={clsx(
                'flex items-start gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors',
                sel === l.n ? 'bg-sky-50 ring-1 ring-sky-300 dark:bg-sky-500/10 dark:ring-sky-700' : 'hover:bg-slate-50 dark:hover:bg-slate-800/60',
              )}
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-900 text-[11px] font-bold text-white dark:bg-white dark:text-slate-900">{l.n}</span>
              <span>
                <b className="text-slate-900 dark:text-white">{l.name}</b>
                {sel === l.n && <span className="block text-slate-600 dark:text-slate-400">{l.info}</span>}
              </span>
            </button>
          ))}
        </div>
      </div>
      <SfpLink />
    </VizFrame>
  )
}

/** Two switches with SFP transceivers: TX on one end connects to RX on the other. */
function SfpLink() {
  const sw = (x: number, label: string, flip: boolean) => (
    <g>
      <rect x={x} y={30} width={110} height={110} rx={10} className="fill-slate-800 dark:fill-slate-700" />
      <text x={x + 55} y={22} textAnchor="middle" className="fill-slate-700 text-[13px] font-semibold dark:fill-slate-200">{label}</text>
      {/* SFP module sticking out */}
      <rect x={flip ? x - 34 : x + 110} y={55} width={34} height={60} rx={4} className="fill-slate-400 dark:fill-slate-500" />
      <text x={flip ? x - 17 : x + 127} y={90} textAnchor="middle" className="fill-slate-900 text-[10px] font-bold">SFP</text>
      <text x={flip ? x + 30 : x + 80} y={74} textAnchor="middle" className="fill-rose-400 text-[11px] font-bold">{flip ? 'RX' : 'TX'}</text>
      <text x={flip ? x + 30 : x + 80} y={104} textAnchor="middle" className="fill-sky-400 text-[11px] font-bold">{flip ? 'TX' : 'RX'}</text>
    </g>
  )
  return (
    <>
      <div className="overflow-x-auto px-2 pt-3">
        <svg viewBox="0 0 620 160" className="mx-auto block w-full min-w-[460px] max-w-2xl">
          {sw(20, 'Switch A', false)}
          {sw(490, 'Switch B', true)}
          {/* top strand: A TX → B RX */}
          <path d="M164 70 L456 70" className="stroke-amber-400" strokeWidth={5} strokeLinecap="round" fill="none" />
          <path d="M164 70 L456 70" stroke="#fef08a" strokeWidth={3} strokeDasharray="12 14" fill="none">
            <animate attributeName="stroke-dashoffset" from="52" to="0" dur="0.8s" repeatCount="indefinite" />
          </path>
          {/* bottom strand: B TX → A RX */}
          <path d="M164 100 L456 100" className="stroke-amber-400" strokeWidth={5} strokeLinecap="round" fill="none" />
          <path d="M164 100 L456 100" stroke="#fef08a" strokeWidth={3} strokeDasharray="12 14" fill="none">
            <animate attributeName="stroke-dashoffset" from="0" to="52" dur="0.8s" repeatCount="indefinite" />
          </path>
          <text x={310} y={60} textAnchor="middle" className="fill-slate-500 text-[11px]">strand 1: A sends → B receives</text>
          <text x={310} y={122} textAnchor="middle" className="fill-slate-500 text-[11px]">strand 2: B sends → A receives</text>
        </svg>
      </div>
      <div className="border-t border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-400">
        <b className="text-slate-900 dark:text-white">SFP (Small Form-factor Pluggable):</b> a small transceiver you slide into the switch's SFP slot. It turns electrical signals into light. A fiber link uses <b>two strands</b>: the{' '}
        <span className="font-bold text-rose-500">TX</span> of one end goes to the <span className="font-bold text-sky-500">RX</span> of the other, so both sides can send at the same time (full duplex).
      </div>
    </>
  )
}
