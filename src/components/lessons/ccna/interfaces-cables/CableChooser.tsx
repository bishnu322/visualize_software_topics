import clsx from 'clsx'
import { useState } from 'react'
import { VizFrame } from '@/components/shared/lesson/VizFrame'
import { DeviceSymbol, type SymbolKind } from '@/components/lessons/ccna/introduction/NetworkSymbols'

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
