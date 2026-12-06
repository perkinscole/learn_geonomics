import type { ReactNode } from 'react';
import type { FigureId } from '../content';

// Schematic teaching plots drawn from fixed synthetic data. They show how each
// plot type is read; none of the numbers are real results.

const W = 600;
const H = 340;
const M = { top: 34, right: 16, bottom: 44, left: 52 };
const PW = W - M.left - M.right;
const PH = H - M.top - M.bottom;

const ink = 'var(--viz-ink)';
const ink2 = 'var(--viz-ink-2)';
const grid = 'var(--viz-grid)';

/** Small deterministic PRNG so the plots are identical on every render. */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}
const normal = (r: () => number) => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());

function Frame({ title, desc, children }: { title: string; desc: string; children: ReactNode }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-2 dark:border-slate-800 dark:bg-slate-900">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${title}. ${desc}`} className="h-auto w-full" fontSize={12}>
        <text x={M.left} y={16} fill={ink} fontSize={13} fontWeight={600}>
          {title}
        </text>
        <text x={W - M.right} y={16} fill={ink2} fontSize={11} textAnchor="end">
          Schematic, synthetic data
        </text>
        {children}
      </svg>
    </div>
  );
}

function Axes(props: {
  x: (v: number) => number;
  y: (v: number) => number;
  xTicks: { v: number; label: string }[];
  yTicks: { v: number; label: string }[];
  xLabel: string;
  yLabel: string;
}) {
  const { x, y, xTicks, yTicks, xLabel, yLabel } = props;
  return (
    <g>
      {yTicks.map((t) => (
        <g key={t.v}>
          <line x1={M.left} x2={W - M.right} y1={y(t.v)} y2={y(t.v)} stroke={grid} />
          <text x={M.left - 6} y={y(t.v) + 4} fill={ink2} textAnchor="end">
            {t.label}
          </text>
        </g>
      ))}
      <line x1={M.left} x2={W - M.right} y1={M.top + PH} y2={M.top + PH} stroke={ink2} />
      {xTicks.map((t) => (
        <text key={t.v} x={x(t.v)} y={M.top + PH + 16} fill={ink2} textAnchor="middle">
          {t.label}
        </text>
      ))}
      <text x={M.left + PW / 2} y={H - 6} fill={ink2} textAnchor="middle">
        {xLabel}
      </text>
      <text transform={`translate(13 ${M.top + PH / 2}) rotate(-90)`} fill={ink2} textAnchor="middle">
        {yLabel}
      </text>
    </g>
  );
}

function Legend({ items, x, y }: { items: { color: string; label: string }[]; x: number; y: number }) {
  let offset = 0;
  return (
    <g>
      {items.map((it) => {
        const at = offset;
        offset += it.label.length * 6.4 + 26;
        return (
          <g key={it.label} transform={`translate(${x + at} ${y})`}>
            <circle cx={5} cy={-4} r={4.5} fill={it.color} />
            <text x={14} y={0} fill={ink2}>
              {it.label}
            </text>
          </g>
        );
      })}
    </g>
  );
}

// ---------- Volcano ----------

const volcanoPoints = (() => {
  const r = rng(7);
  return Array.from({ length: 320 }, () => {
    const lfc = Math.max(-3.8, Math.min(3.8, normal(r) * 1.15));
    const sig = Math.max(0, Math.abs(lfc) * 1.9 + normal(r) * 0.9 - 0.6);
    return { lfc, sig: Math.min(sig, 9.6) };
  });
})();

function Volcano() {
  const x = (v: number) => M.left + ((v + 4) / 8) * PW;
  const y = (v: number) => M.top + PH - (v / 10) * PH;
  const SIG = -Math.log10(0.05);
  const color = (p: { lfc: number; sig: number }) =>
    p.sig < SIG || Math.abs(p.lfc) < 1 ? 'var(--viz-muted)' : p.lfc > 0 ? 'var(--viz-2)' : 'var(--viz-1)';
  const describe = (p: { lfc: number; sig: number }) =>
    `log2 fold change ${p.lfc.toFixed(2)}, adjusted p = ${Math.pow(10, -p.sig).toPrecision(2)}`;
  return (
    <Frame
      title="Volcano plot"
      desc="Each point is a gene. Horizontal position is log2 fold change, height is minus log10 adjusted p-value. Genes beyond the dashed thresholds are highlighted as higher or lower in the condition."
    >
      <Axes
        x={x}
        y={y}
        xTicks={[-4, -2, 0, 2, 4].map((v) => ({ v, label: String(v) }))}
        yTicks={[0, 2, 4, 6, 8, 10].map((v) => ({ v, label: String(v) }))}
        xLabel="log₂ fold change (condition vs control)"
        yLabel="−log₁₀ adjusted p"
      />
      {[-1, 1].map((v) => (
        <line key={v} x1={x(v)} x2={x(v)} y1={M.top} y2={M.top + PH} stroke={ink2} strokeDasharray="4 4" />
      ))}
      <line x1={M.left} x2={W - M.right} y1={y(SIG)} y2={y(SIG)} stroke={ink2} strokeDasharray="4 4" />
      <text x={W - M.right - 4} y={y(SIG) - 5} fill={ink2} textAnchor="end" fontSize={11}>
        adjusted p = 0.05
      </text>
      {volcanoPoints.map((p, i) => (
        <circle key={i} cx={x(p.lfc)} cy={y(p.sig)} r={3.5} fill={color(p)} fillOpacity={0.85}>
          <title>{describe(p)}</title>
        </circle>
      ))}
      <Legend
        x={M.left + 4}
        y={M.top + 10}
        items={[
          { color: 'var(--viz-1)', label: 'Lower in condition' },
          { color: 'var(--viz-2)', label: 'Higher in condition' },
          { color: 'var(--viz-muted)', label: 'Not significant' },
        ]}
      />
    </Frame>
  );
}

// ---------- Manhattan ----------

// Approximate relative chromosome lengths (Mb), enough for a schematic x-axis.
const CHR_MB = [248, 242, 198, 190, 182, 171, 159, 145, 138, 134, 135, 133, 114, 107, 102, 90, 83, 80, 59, 64, 47, 51];
const PEAKS: Record<number, { at: number; height: number }> = {
  3: { at: 0.6, height: 11 },
  6: { at: 0.2, height: 8.6 },
  10: { at: 0.6, height: 19 },
  11: { at: 0.15, height: 9.4 },
};

const manhattan = (() => {
  const r = rng(21);
  const total = CHR_MB.reduce((a, b) => a + b, 0);
  let start = 0;
  const chroms = CHR_MB.map((mb, i) => {
    const c = { chr: i + 1, start: start / total, width: mb / total };
    start += mb;
    return c;
  });
  const points: { chr: number; pos: number; v: number }[] = [];
  for (const c of chroms) {
    const n = Math.round(c.width * 900);
    for (let i = 0; i < n; i++) {
      // Under the null, −log10(p) is exponentially distributed.
      points.push({ chr: c.chr, pos: c.start + r() * c.width, v: Math.min(6.2, -Math.log10(1 - r() * 0.9999)) });
    }
    const peak = PEAKS[c.chr];
    if (peak) {
      // A tower: many correlated variants around the lead variant.
      for (let i = 0; i < 26; i++) {
        const spread = (r() - 0.5) * 0.012;
        const v = peak.height * (1 - Math.abs(spread) * 110) * (0.35 + 0.65 * r());
        points.push({ chr: c.chr, pos: c.start + peak.at * c.width + spread, v: Math.max(1, v) });
      }
      points.push({ chr: c.chr, pos: c.start + peak.at * c.width, v: peak.height });
    }
  }
  return { chroms, points };
})();

function Manhattan() {
  const x = (v: number) => M.left + v * PW;
  const y = (v: number) => M.top + PH - (v / 20) * PH;
  const GWS = -Math.log10(5e-8);
  return (
    <Frame
      title="Manhattan plot"
      desc="Each point is a genetic variant, placed by position along chromosomes 1 to 22. Height is minus log10 p-value. A dashed line marks genome-wide significance at 5 times 10 to the minus 8. Four regions rise above it, the tallest on chromosome 10."
    >
      <Axes
        x={x}
        y={y}
        xTicks={manhattan.chroms
          .filter((c) => c.chr <= 12 || c.chr % 2 === 0)
          .map((c) => ({ v: c.start + c.width / 2, label: String(c.chr) }))}
        yTicks={[0, 5, 10, 15, 20].map((v) => ({ v, label: String(v) }))}
        xLabel="Chromosome"
        yLabel="−log₁₀ p"
      />
      {manhattan.points.map((p, i) => (
        <circle
          key={i}
          cx={x(p.pos)}
          cy={y(p.v)}
          r={2.4}
          fill={p.chr % 2 === 1 ? 'var(--viz-1)' : 'var(--viz-1-soft)'}
        >
          {p.v > GWS && <title>{`Chromosome ${p.chr}, p = ${Math.pow(10, -p.v).toPrecision(2)}`}</title>}
        </circle>
      ))}
      <line x1={M.left} x2={W - M.right} y1={y(GWS)} y2={y(GWS)} stroke={ink} strokeDasharray="5 4" />
      <text x={W - M.right - 4} y={y(GWS) - 5} fill={ink} fontSize={11} textAnchor="end">
        genome-wide significance, p = 5 × 10⁻⁸
      </text>
    </Frame>
  );
}

// ---------- Survival ----------

type Step = { t: number; event: boolean };
// Follow-up of 20 people per group over 10 years: events (true) and censored observations (false).
const NON_CARRIERS: Step[] = [
  { t: 1.6, event: true }, { t: 2.4, event: false }, { t: 3.9, event: true }, { t: 4.8, event: false },
  { t: 6.1, event: true }, { t: 7.0, event: false }, { t: 8.3, event: true }, { t: 9.1, event: false },
];
const CARRIERS: Step[] = [
  { t: 0.8, event: true }, { t: 1.5, event: true }, { t: 2.1, event: true }, { t: 2.6, event: false },
  { t: 3.0, event: true }, { t: 3.7, event: true }, { t: 4.3, event: true }, { t: 4.9, event: true },
  { t: 5.2, event: false }, { t: 5.6, event: true }, { t: 6.0, event: true }, { t: 6.4, event: true },
  { t: 7.1, event: true }, { t: 7.7, event: false }, { t: 8.2, event: true }, { t: 8.9, event: true },
];

/** Kaplan–Meier estimate: at each event, survival is multiplied by (1 − 1 / number still at risk). */
function kaplanMeier(steps: Step[], n: number) {
  let atRisk = n;
  let s = 1;
  const curve = [{ t: 0, s: 1 }];
  const censored: { t: number; s: number }[] = [];
  for (const step of steps) {
    if (step.event) {
      s *= 1 - 1 / atRisk;
      curve.push({ t: step.t, s });
    } else {
      censored.push({ t: step.t, s });
    }
    atRisk -= 1;
  }
  curve.push({ t: 10, s });
  return { curve, censored };
}

function Survival() {
  const x = (v: number) => M.left + (v / 10) * (PW - 96);
  const y = (v: number) => M.top + PH - v * PH;
  const groups = [
    { name: 'Non-carriers', color: 'var(--viz-1)', km: kaplanMeier(NON_CARRIERS, 20) },
    { name: 'Carriers', color: 'var(--viz-2)', km: kaplanMeier(CARRIERS, 20) },
  ];
  const stepPath = (curve: { t: number; s: number }[]) =>
    curve.map((p, i) => (i === 0 ? `M${x(p.t)},${y(p.s)}` : `H${x(p.t)}V${y(p.s)}`)).join('');
  const carriers = groups[1].km.curve;
  const median = carriers.find((p) => p.s <= 0.5);
  return (
    <Frame
      title="Kaplan–Meier survival curves"
      desc="Two step curves show the fraction of people still free of the event over ten years. The carrier curve falls faster and crosses 50 percent, its median survival, at about six years. The non-carrier curve stays above 75 percent. Tick marks show censored observations."
    >
      <Axes
        x={x}
        y={y}
        xTicks={[0, 2, 4, 6, 8, 10].map((v) => ({ v, label: String(v) }))}
        yTicks={[0, 0.25, 0.5, 0.75, 1].map((v) => ({ v, label: `${v * 100}%` }))}
        xLabel="Years of follow-up"
        yLabel="Event-free"
      />
      <line x1={M.left} x2={median ? x(median.t) : x(10)} y1={y(0.5)} y2={y(0.5)} stroke={ink2} strokeDasharray="4 4" />
      {median && (
        <>
          <line x1={x(median.t)} x2={x(median.t)} y1={y(0.5)} y2={y(0)} stroke={ink2} strokeDasharray="4 4" />
          <text x={x(median.t) + 5} y={y(0) - 6} fill={ink2} fontSize={11}>
            median ≈ {median.t.toFixed(1)} y
          </text>
        </>
      )}
      {groups.map((g) => {
        const last = g.km.curve[g.km.curve.length - 1];
        return (
          <g key={g.name}>
            <path d={stepPath(g.km.curve)} fill="none" stroke={g.color} strokeWidth={2} />
            {g.km.censored.map((c) => (
              <line key={c.t} x1={x(c.t)} x2={x(c.t)} y1={y(c.s) - 5} y2={y(c.s) + 5} stroke={g.color} strokeWidth={2}>
                <title>{`Censored at ${c.t} years`}</title>
              </line>
            ))}
            <circle cx={x(10) + 8} cy={y(last.s)} r={4.5} fill={g.color} />
            <text x={x(10) + 17} y={y(last.s) + 4} fill={ink}>
              {g.name}
            </text>
          </g>
        );
      })}
      <text x={M.left + 6} y={M.top + PH - 8} fill={ink2} fontSize={11}>
        | = censored (left the study or follow-up ended)
      </text>
    </Frame>
  );
}

export function Figure({ id }: { id: FigureId }) {
  if (id === 'volcano') return <Volcano />;
  if (id === 'manhattan') return <Manhattan />;
  return <Survival />;
}
