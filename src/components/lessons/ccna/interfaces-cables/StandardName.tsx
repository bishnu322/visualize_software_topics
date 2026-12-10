import { useState } from 'react'
import { VizFrame } from '@/components/shared/lesson/VizFrame'
import { Tabs } from '@/components/shared/ui'

interface Std {
  name: string
  speedPart: string
  speedMeaning: string
  suffix: string
  suffixMeaning: string
  ieee: string
  common: string
  medium: 'copper' | 'fiber'
  cable: string
  maxLength: string
  uses: string
}

const STANDARDS: Std[] = [
  { name: '10BASE-T', speedPart: '10', speedMeaning: '10 Mbps', suffix: 'T', suffixMeaning: 'Twisted pair (copper)', ieee: '802.3i', common: 'Ethernet', medium: 'copper', cable: 'UTP', maxLength: '100 m', uses: '2 pairs (4 wires)' },
  { name: '100BASE-T', speedPart: '100', speedMeaning: '100 Mbps', suffix: 'T', suffixMeaning: 'Twisted pair (copper)', ieee: '802.3u', common: 'Fast Ethernet', medium: 'copper', cable: 'UTP', maxLength: '100 m', uses: '2 pairs (4 wires)' },
  { name: '1000BASE-T', speedPart: '1000', speedMeaning: '1000 Mbps = 1 Gbps', suffix: 'T', suffixMeaning: 'Twisted pair (copper)', ieee: '802.3ab', common: 'Gigabit Ethernet', medium: 'copper', cable: 'UTP', maxLength: '100 m', uses: '4 pairs (8 wires)' },
  { name: '10GBASE-T', speedPart: '10G', speedMeaning: '10 Gbps', suffix: 'T', suffixMeaning: 'Twisted pair (copper)', ieee: '802.3an', common: '10 Gig Ethernet', medium: 'copper', cable: 'UTP', maxLength: '100 m', uses: '4 pairs (8 wires)' },
  { name: '1000BASE-LX', speedPart: '1000', speedMeaning: '1000 Mbps = 1 Gbps', suffix: 'LX', suffixMeaning: 'Long wavelength (fiber)', ieee: '802.3z', common: 'Gigabit Ethernet', medium: 'fiber', cable: 'Multimode or single-mode', maxLength: '550 m (MMF) / 5 km (SMF)', uses: '2 strands' },
  { name: '10GBASE-SR', speedPart: '10G', speedMeaning: '10 Gbps', suffix: 'SR', suffixMeaning: 'Short Range (fiber)', ieee: '802.3ae', common: '10 Gig Ethernet', medium: 'fiber', cable: 'Multimode', maxLength: '400 m', uses: '2 strands' },
  { name: '10GBASE-LR', speedPart: '10G', speedMeaning: '10 Gbps', suffix: 'LR', suffixMeaning: 'Long Range (fiber)', ieee: '802.3ae', common: '10 Gig Ethernet', medium: 'fiber', cable: 'Single-mode', maxLength: '10 km', uses: '2 strands' },
  { name: '10GBASE-ER', speedPart: '10G', speedMeaning: '10 Gbps', suffix: 'ER', suffixMeaning: 'Extended Range (fiber)', ieee: '802.3ae', common: '10 Gig Ethernet', medium: 'fiber', cable: 'Single-mode', maxLength: '30 km', uses: '2 strands' },
]

function Chip({ text, meaning, className }: { text: string; meaning: string; className: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <span className={`rounded-lg px-3 py-2 font-mono text-2xl font-bold sm:text-3xl ${className}`}>{text}</span>
      <span className="max-w-[9rem] text-center text-xs text-slate-600 dark:text-slate-400">{meaning}</span>
    </div>
  )
}

export function StandardName() {
  const [name, setName] = useState(STANDARDS[2].name)
  const s = STANDARDS.find((x) => x.name === name)!
  const fiber = s.medium === 'fiber'

  const facts = [
    ['IEEE standard', s.ieee],
    ['Common name', s.common],
    ['Cable', s.cable],
    ['Max length', s.maxLength],
    ['Uses', s.uses],
  ]

  return (
    <VizFrame title="Decode an Ethernet standard name" hint="Pick a standard">
      <div className="flex justify-center border-b border-slate-200 p-3 dark:border-slate-800">
        <Tabs value={name} onChange={setName} options={STANDARDS.map((x) => ({ value: x.name, label: x.name }))} />
      </div>
      <div className="flex flex-wrap items-start justify-center gap-2 px-4 py-6 sm:gap-3">
        <Chip text={s.speedPart} meaning={`Speed: ${s.speedMeaning}`} className="bg-sky-100 text-sky-800 dark:bg-sky-500/15 dark:text-sky-300" />
        <Chip text="BASE" meaning="Baseband signalling (one signal on the wire)" className="bg-violet-100 text-violet-800 dark:bg-violet-500/15 dark:text-violet-300" />
        <span className="pt-2 font-mono text-2xl text-slate-400 sm:text-3xl">-</span>
        <Chip
          text={s.suffix}
          meaning={s.suffixMeaning}
          className={fiber ? 'bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300' : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300'}
        />
      </div>
      <dl className="grid grid-cols-2 gap-px border-t border-slate-200 bg-slate-200 text-sm sm:grid-cols-5 dark:border-slate-800 dark:bg-slate-800">
        {facts.map(([k, v]) => (
          <div key={k} className="bg-slate-50 px-3 py-2.5 dark:bg-slate-950/50">
            <dt className="text-[11px] uppercase tracking-wide text-slate-500">{k}</dt>
            <dd className="font-medium text-slate-900 dark:text-white">{v}</dd>
          </div>
        ))}
      </dl>
    </VizFrame>
  )
}
