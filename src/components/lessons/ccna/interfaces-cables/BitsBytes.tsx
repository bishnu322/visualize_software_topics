import clsx from 'clsx'
import { useState } from 'react'
import { VizFrame } from '@/components/shared/lesson/VizFrame'
import { Tabs } from '@/components/shared/ui'

const UNITS = [
  { short: 'Kb', name: 'kilobit', bits: '1,000' },
  { short: 'Mb', name: 'megabit', bits: '1,000,000' },
  { short: 'Gb', name: 'gigabit', bits: '1,000,000,000' },
  { short: 'Tb', name: 'terabit', bits: '1,000,000,000,000' },
]

const SPEEDS = [
  { value: '10', label: '10 Mbps', mbps: 10 },
  { value: '100', label: '100 Mbps', mbps: 100 },
  { value: '1000', label: '1 Gbps', mbps: 1000 },
  { value: '10000', label: '10 Gbps', mbps: 10000 },
] as const
type Speed = (typeof SPEEDS)[number]['value']

export function BitsBytes() {
  const [bits, setBits] = useState([0, 1, 0, 0, 0, 0, 0, 1])
  const [speed, setSpeed] = useState<Speed>('100')
  const value = bits.reduce((acc, b) => acc * 2 + b, 0)
  const mbps = SPEEDS.find((s) => s.value === speed)!.mbps
  const mBps = mbps / 8

  return (
    <VizFrame title="Bits, bytes and link speed" hint="Click the bits, then pick a link speed">
      {/* 8 bits = 1 byte */}
      <div className="border-b border-slate-200 px-4 py-5 dark:border-slate-800">
        <div className="mb-3 text-center text-sm font-semibold text-slate-700 dark:text-slate-200">8 bits = 1 byte</div>
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {bits.map((b, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setBits((prev) => prev.map((v, j) => (j === i ? 1 - v : v)))}
              aria-label={`Bit ${i + 1}: ${b}`}
              className={clsx(
                'flex h-11 w-9 flex-col items-center justify-center rounded-lg font-mono text-lg font-bold transition-colors',
                b ? 'bg-sky-500 text-white shadow-sm' : 'bg-slate-100 text-slate-400 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700',
              )}
            >
              {b}
            </button>
          ))}
          <span className="ml-3 rounded-lg bg-amber-100 px-3 py-2 font-mono text-sm text-amber-900 dark:bg-amber-500/15 dark:text-amber-300">= {value}</span>
        </div>
        <p className="mt-2 text-center text-xs text-slate-500">Each bit is a 0 or a 1. Eight of them together make one byte, which can hold a number from 0 to 255.</p>
      </div>

      {/* Unit ladder */}
      <div className="border-b border-slate-200 px-4 py-5 dark:border-slate-800">
        <div className="mb-3 text-center text-sm font-semibold text-slate-700 dark:text-slate-200">Each step is ×1,000</div>
        <div className="mx-auto flex max-w-2xl flex-col gap-2">
          {UNITS.map((u, i) => (
            <div key={u.short} className="flex items-center gap-3">
              <span className="w-24 shrink-0 text-right font-mono text-sm font-bold text-slate-800 dark:text-slate-100">1 {u.short}</span>
              <div className="relative h-7 flex-1 rounded-md bg-slate-100 dark:bg-slate-800">
                <div className="h-full rounded-md bg-gradient-to-r from-sky-400 to-indigo-500 transition-all" style={{ width: `${25 * (i + 1)}%` }} />
                <span className="absolute inset-y-0 left-2 flex items-center font-mono text-[11px] font-semibold text-white drop-shadow">{u.bits} bits</span>
              </div>
              <span className="hidden w-20 shrink-0 text-xs text-slate-500 sm:block">{u.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Speed converter */}
      <div className="flex justify-center border-b border-slate-200 p-3 dark:border-slate-800">
        <Tabs value={speed} onChange={setSpeed} options={SPEEDS.map((s) => ({ value: s.value, label: s.label }))} />
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3 px-4 py-5">
        <div className="rounded-xl bg-sky-50 px-4 py-3 text-center dark:bg-sky-500/10">
          <div className="text-xs text-slate-500">Link speed</div>
          <div className="font-mono text-xl font-bold text-sky-700 dark:text-sky-300">{mbps.toLocaleString()} Mbps</div>
          <div className="text-[11px] text-slate-500">mega<b>bits</b> per second</div>
        </div>
        <span className="font-mono text-lg text-slate-400">÷ 8 =</span>
        <div className="rounded-xl bg-emerald-50 px-4 py-3 text-center dark:bg-emerald-500/10">
          <div className="text-xs text-slate-500">Download speed</div>
          <div className="font-mono text-xl font-bold text-emerald-700 dark:text-emerald-300">{mBps.toLocaleString()} MB/s</div>
          <div className="text-[11px] text-slate-500">mega<b>bytes</b> per second</div>
        </div>
      </div>
      <div className="border-t border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-400">
        Network speed is always measured in <b className="text-slate-900 dark:text-white">bits</b> per second (small <b>b</b>). File sizes are in <b className="text-slate-900 dark:text-white">bytes</b> (big <b>B</b>). That is why a{' '}
        {mbps.toLocaleString()} Mbps link downloads a file at about {mBps.toLocaleString()} MB/s.
      </div>
    </VizFrame>
  )
}
