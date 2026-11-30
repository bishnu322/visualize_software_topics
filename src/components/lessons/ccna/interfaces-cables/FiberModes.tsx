import { useState } from 'react'
import { VizFrame } from '@/components/shared/lesson/VizFrame'
import { Tabs } from '@/components/shared/ui'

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
        <Tabs value={mode} onChange={setMode} options={[{ value: 'multi', label: 'Multimode (MMF)' }, { value: 'single', label: 'Single-mode (SMF)' }]} />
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
