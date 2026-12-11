import clsx from "clsx";
import { useState, type ReactNode } from "react";
import { VizFrame } from "@/components/shared/lesson/VizFrame";

export type SymbolKind =
  | "network"
  | "client"
  | "server"
  | "switch"
  | "router"
  | "firewall";

// Network-diagram blue, shared by every device except the firewall.
const BLUE = { base: "#1d70b8", light: "#4a9be0", dark: "#14507f" };
const BRICK = { base: "#c2410c", light: "#ea580c", dark: "#7c2d12" };

/** One arrow on a router's top face; drawn pointing up, then rotated into place. */
function RouterArrow({ angle, inward }: { angle: number; inward: boolean }) {
  const d = inward
    ? "M0 -36 V-14 M-7 -18 L0 -6 L7 -18"
    : "M0 -6 V-28 M-7 -24 L0 -36 L7 -24";
  return (
    <path
      d={d}
      transform={`rotate(${angle})`}
      fill="none"
      stroke="#fff"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
    />
  );
}

function RouterShape() {
  return (
    <g stroke={BLUE.dark} strokeWidth={1.5}>
      <path d="M10 32 V52 A40 13 0 0 0 90 52 V32" fill={BLUE.base} />
      <ellipse cx={50} cy={32} rx={40} ry={13} fill={BLUE.light} />
      <g transform="translate(50 32) scale(1 0.34)">
        <RouterArrow angle={45} inward={false} />
        <RouterArrow angle={225} inward={false} />
        <RouterArrow angle={135} inward />
        <RouterArrow angle={315} inward />
      </g>
    </g>
  );
}

function SwitchShape() {
  // The arrows are drawn flat (u: 0..62 across, v: 0..20 deep) and sheared onto the top face.
  const arrows = [
    { v: 4, right: true },
    { v: 8.5, right: false },
    { v: 13, right: true },
    { v: 17.5, right: false },
  ];
  return (
    <g stroke={BLUE.dark} strokeWidth={1.5} strokeLinejoin="round">
      <path d="M10 34 L28 14 L90 14 L72 34 Z" fill={BLUE.light} />
      <rect x={10} y={34} width={62} height={24} fill={BLUE.base} />
      <path d="M72 34 L90 14 V38 L72 58 Z" fill={BLUE.dark} />
      <g transform="matrix(1 0 0.9 -1 10 34)">
        {arrows.map(({ v, right }) => (
          <path
            key={v}
            d={
              right
                ? `M10 ${v} H44 M40 ${v - 1.6} L45 ${v} L40 ${v + 1.6}`
                : `M48 ${v} H14 M18 ${v - 1.6} L13 ${v} L18 ${v + 1.6}`
            }
            fill="none"
            stroke="#fff"
            strokeWidth={2.2}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </g>
    </g>
  );
}

function FirewallShape() {
  const rows = [20, 32, 44, 56];
  return (
    <g stroke={BRICK.dark} strokeWidth={1.5} strokeLinejoin="round">
      <path d="M10 20 L20 10 L98 10 L88 20 Z" fill={BRICK.light} />
      <path d="M88 20 L98 10 V58 L88 68 Z" fill={BRICK.dark} />
      <rect x={10} y={20} width={78} height={48} fill={BRICK.base} />
      <g stroke="#fde68a" strokeWidth={1.6} strokeOpacity={0.85}>
        {rows.slice(1).map((y) => (
          <line key={y} x1={10} y1={y} x2={88} y2={y} />
        ))}
        {rows.map((y, i) =>
          (i % 2 === 0 ? [30, 49, 68] : [20, 40, 59, 78]).map((x) => (
            <line key={`${y}-${x}`} x1={x} y1={y} x2={x} y2={y + 12} />
          )),
        )}
      </g>
    </g>
  );
}

function ServerShape() {
  return (
    <g stroke={BLUE.dark} strokeWidth={1.5} strokeLinejoin="round">
      <path d="M34 10 L44 3 L76 3 L66 10 Z" fill={BLUE.light} />
      <path d="M66 10 L76 3 V68 L66 76 Z" fill={BLUE.dark} />
      <rect x={34} y={10} width={32} height={66} fill={BLUE.base} />
      <g stroke="#fff" strokeWidth={2} strokeLinecap="round">
        {[20, 27, 34, 41].map((y) => (
          <line key={y} x1={40} y1={y} x2={60} y2={y} />
        ))}
      </g>
      <circle cx={41} cy={66} r={2.5} fill="#4ade80" stroke="none" />
      <circle cx={49} cy={66} r={2.5} fill="#fff" stroke="none" opacity={0.7} />
    </g>
  );
}

function ClientShape() {
  return (
    <g stroke={BLUE.dark} strokeWidth={1.5} strokeLinejoin="round">
      <rect x={18} y={6} width={64} height={44} rx={3} fill={BLUE.base} />
      <rect x={23} y={11} width={54} height={33} rx={1.5} fill="#dbeafe" />
      <path
        d="M26 38 L40 26 L50 33 L62 20 L74 30"
        fill="none"
        stroke={BLUE.light}
        strokeWidth={2}
        strokeLinecap="round"
      />
      <path d="M44 50 H56 L59 60 H41 Z" fill={BLUE.dark} />
      <rect x={32} y={60} width={36} height={4} rx={1.5} fill={BLUE.dark} />
      <path d="M16 68 H84 L90 78 H10 Z" fill={BLUE.light} />
      <g stroke="#fff" strokeWidth={1} opacity={0.8}>
        <line x1={18} y1={71.5} x2={82} y2={71.5} />
        <line x1={15} y1={75} x2={85} y2={75} />
      </g>
    </g>
  );
}

function NetworkShape() {
  return (
    <path
      d="M25 64 A14 14 0 0 1 23 36 A18 18 0 0 1 55 24 A16 16 0 0 1 83 34 A15 15 0 0 1 81 64 Z"
      fill={BLUE.light}
      stroke={BLUE.dark}
      strokeWidth={1.5}
      strokeLinejoin="round"
    />
  );
}

const SHAPES: Record<SymbolKind, () => ReactNode> = {
  network: NetworkShape,
  client: ClientShape,
  server: ServerShape,
  switch: SwitchShape,
  router: RouterShape,
  firewall: FirewallShape,
};

export const SYMBOL_LABEL: Record<SymbolKind, string> = {
  network: "Network / Internet",
  client: "Client (PC)",
  server: "Server",
  switch: "Switch",
  router: "Router",
  firewall: "Firewall",
};

/** A standard network-diagram symbol. Usable as an <svg> or nested inside one (pass x/y). */
export function DeviceSymbol({
  kind,
  size = 96,
  x,
  y,
  title,
}: {
  kind: SymbolKind;
  size?: number;
  x?: number;
  y?: number;
  title?: string;
}) {
  const Shape = SHAPES[kind];
  return (
    <svg
      x={x}
      y={y}
      width={size}
      height={size * 0.8}
      viewBox="0 0 100 80"
      role="img"
      aria-label={title ?? `${SYMBOL_LABEL[kind]} symbol`}
    >
      <Shape />
    </svg>
  );
}

/** Big symbol shown at the top of each subtopic section. */
export function SymbolCard({
  kind,
  layer,
  children,
}: {
  kind: SymbolKind;
  layer: string;
  children: ReactNode;
}) {
  return (
    <figure className="not-prose my-6 flex flex-col items-center gap-4 rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-5 sm:flex-row sm:items-center dark:border-slate-800 dark:from-slate-900 dark:to-slate-950">
      <div className="flex h-32 w-40 shrink-0 items-center justify-center rounded-xl bg-white shadow-inner ring-1 ring-slate-200 dark:bg-slate-800/60 dark:ring-slate-700">
        <DeviceSymbol kind={kind} size={130} />
      </div>
      <figcaption className="text-center sm:text-left">
        <div className="text-lg font-bold text-slate-900 dark:text-white">
          {SYMBOL_LABEL[kind]}
        </div>
        <div className="mt-0.5 font-mono text-xs uppercase tracking-wide text-slate-500">
          {layer}
        </div>
        <p className="mt-2 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
          {children}
        </p>
      </figcaption>
    </figure>
  );
}

// ─── Sample network: every symbol in one small office diagram ──────────────────────────

interface Node {
  id: string;
  kind: SymbolKind;
  label: string;
  x: number;
  y: number;
  info: string;
}

const NODES: Node[] = [
  {
    id: "pc1",
    kind: "client",
    label: "PC 1",
    x: 20,
    y: 20,
    info: "A client. It asks for things: web pages, files, email.",
  },
  {
    id: "pc2",
    kind: "client",
    label: "PC 2",
    x: 20,
    y: 190,
    info: "Another client on the same LAN. It talks to PC 1 through the switch.",
  },
  {
    id: "srv",
    kind: "server",
    label: "File server",
    x: 190,
    y: 240,
    info: "A server. It waits for requests and answers them (here: shared files).",
  },
  {
    id: "sw",
    kind: "switch",
    label: "Switch",
    x: 190,
    y: 105,
    info: "Connects devices inside the LAN. Forwards frames using MAC addresses.",
  },
  {
    id: "r",
    kind: "router",
    label: "Router",
    x: 360,
    y: 105,
    info: "Connects the LAN to other networks. Forwards packets using IP addresses.",
  },
  {
    id: "fw",
    kind: "firewall",
    label: "Firewall",
    x: 530,
    y: 105,
    info: "Checks every packet entering or leaving and blocks what the rules deny.",
  },
  {
    id: "net",
    kind: "network",
    label: "Internet",
    x: 700,
    y: 100,
    info: 'A cloud means "a network we don\'t draw in detail", usually the internet or a WAN.',
  },
];

const LINKS: [string, string][] = [
  ["pc1", "sw"],
  ["pc2", "sw"],
  ["srv", "sw"],
  ["sw", "r"],
  ["r", "fw"],
  ["fw", "net"],
];
const SIZE = 100;
const center = (n: Node) => ({ cx: n.x + SIZE / 2, cy: n.y + SIZE * 0.4 });

export function SampleNetwork() {
  const [active, setActive] = useState<string>("r");
  const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));
  const current = byId[active];

  return (
    <VizFrame
      title="A small office network, drawn with standard symbols"
      hint="Click a device"
    >
      <div className="overflow-x-auto px-2 pt-4">
        <svg
          viewBox="0 0 820 370"
          className="mx-auto block w-full min-w-[560px] max-w-3xl"
        >
          {LINKS.map(([a, b]) => {
            const p = center(byId[a]);
            const q = center(byId[b]);
            const lit = a === active || b === active;
            return (
              <line
                key={a + b}
                x1={p.cx}
                y1={p.cy}
                x2={q.cx}
                y2={q.cy}
                strokeWidth={lit ? 3.5 : 2.5}
                className={clsx(
                  "transition-colors",
                  lit
                    ? "stroke-sky-500"
                    : "stroke-slate-300 dark:stroke-slate-600",
                )}
              />
            );
          })}
          {NODES.map((n) => {
            const on = n.id === active;
            return (
              <g
                key={n.id}
                onClick={() => setActive(n.id)}
                className="cursor-pointer"
                role="button"
                aria-label={n.label}
                aria-pressed={on}
              >
                <rect
                  x={n.x - 6}
                  y={n.y - 6}
                  width={SIZE + 12}
                  height={SIZE * 0.8 + 34}
                  rx={12}
                  className={clsx(
                    "transition-colors",
                    on
                      ? "fill-sky-50 stroke-sky-500 dark:fill-slate-800"
                      : "fill-white stroke-transparent hover:stroke-slate-300 dark:fill-slate-900 dark:hover:stroke-slate-600",
                  )}
                  strokeWidth={2}
                />
                <DeviceSymbol kind={n.kind} size={SIZE} x={n.x} y={n.y} />
                <text
                  x={n.x + SIZE / 2}
                  y={n.y + SIZE * 0.8 + 18}
                  textAnchor="middle"
                  className="fill-slate-700 text-[15px] font-semibold dark:fill-slate-200"
                >
                  {n.label}
                </text>
              </g>
            );
          })}
          <text
            x={110}
            y={360}
            textAnchor="middle"
            className="fill-slate-400 text-[13px]"
          >
            LAN (inside)
          </text>
          <text
            x={750}
            y={360}
            textAnchor="middle"
            className="fill-slate-400 text-[13px]"
          >
            Outside
          </text>
        </svg>
      </div>
      <div className="flex items-start gap-3 border-t border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/50">
        <DeviceSymbol kind={current.kind} size={48} />
        <div>
          <div className="font-semibold text-slate-900 dark:text-white">
            {current.label}
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {current.info}
          </p>
        </div>
      </div>
    </VizFrame>
  );
}

/** Compact legend: all six symbols side by side, for quick revision. */
export function SymbolLegend() {
  const kinds = Object.keys(SHAPES) as SymbolKind[];
  return (
    <VizFrame title="Symbol cheat sheet">
      <div className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-3">
        {kinds.map((k) => (
          <div
            key={k}
            className="flex flex-col items-center rounded-xl border border-slate-200 p-3 dark:border-slate-800"
          >
            <DeviceSymbol kind={k} size={84} />
            <span className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
              {SYMBOL_LABEL[k]}
            </span>
          </div>
        ))}
      </div>
    </VizFrame>
  );
}
