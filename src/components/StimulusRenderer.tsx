import { useState } from 'react';
import type {
  ArtificialLanguageStimulus,
  DataTableStimulus,
  GroupedBarStimulus,
  MultiLineStimulus,
  NumberedListStimulus,
  QuestionStimulus,
  ScatterPlotStimulus,
  TableBSStimulus,
} from '../types/quiz';

interface StimulusRendererProps {
  questionId: number;
  stimulus: QuestionStimulus;
  scratchpad?: Record<number, 'B' | 'S'>;
  onScratchpadToggle?: (rowId: number, value: 'B' | 'S') => void;
}

function TableBSView({
  stimulus,
  scratchpad = {},
  onScratchpadToggle,
}: {
  stimulus: TableBSStimulus;
  scratchpad?: Record<number, 'B' | 'S'>;
  onScratchpadToggle?: (rowId: number, value: 'B' | 'S') => void;
}) {
  const currentPattern = stimulus.rows
    .map((r) => scratchpad[r.id] ?? '_')
    .join('');
  const hasAnyMark = stimulus.rows.some((r) => scratchpad[r.id]);

  return (
    <div className="space-y-4">
      <p className="text-[15.5px] sm:text-base leading-[1.7] text-[#0A192F]/90">
        {stimulus.leadParagraph}
      </p>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/80 px-4 py-2.5">
          <span className="text-xs font-semibold tracking-wide text-[#0A192F]">
            {stimulus.tableTitle}
          </span>
          <span className="text-xs text-slate-500">
            Coret-coret B/S bersifat opsional{hasAnyMark ? ` · Pola: ` : ''}
            {hasAnyMark && (
              <strong className="font-mono text-[#0052D4] tracking-widest">
                {currentPattern}
              </strong>
            )}
          </span>
        </div>

        <div className="overflow-x-auto clean-scroll">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-[#0A192F] text-white">
                <th className="w-10 px-3 py-3 font-semibold text-center">No</th>
                <th className="px-4 py-3 font-semibold">Pernyataan</th>
                <th className="w-32 px-3 py-3 font-semibold text-center">
                  {stimulus.colBLabel}
                </th>
                <th className="w-36 px-3 py-3 font-semibold text-center">
                  {stimulus.colSLabel}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {stimulus.rows.map((row) => {
                const val = scratchpad[row.id];
                return (
                  <tr
                    key={row.id}
                    className="hover:bg-[#F4F7FC]/70 transition-colors"
                  >
                    <td className="px-3 py-3 text-center font-mono text-xs font-semibold text-slate-500">
                      {row.id}
                    </td>
                    <td className="px-4 py-3 leading-relaxed text-[#0A192F]">
                      {row.statement}
                    </td>
                    <td className="px-3 py-3 text-center">
                      <button
                        type="button"
                        aria-label={`Tandai baris ${row.id} sebagai Memperlemah (B)`}
                        aria-pressed={val === 'B'}
                        onClick={() => onScratchpadToggle?.(row.id, 'B')}
                        className={`inline-flex h-9 w-16 items-center justify-center rounded-lg border text-xs font-bold transition-colors ${
                          val === 'B'
                            ? 'border-[#0052D4] bg-[#0052D4] text-white'
                            : 'border-slate-300 bg-white text-slate-600 hover:border-[#0052D4]/60'
                        }`}
                      >
                        B
                      </button>
                    </td>
                    <td className="px-3 py-3 text-center">
                      <button
                        type="button"
                        aria-label={`Tandai baris ${row.id} sebagai Tidak Memperlemah (S)`}
                        aria-pressed={val === 'S'}
                        onClick={() => onScratchpadToggle?.(row.id, 'S')}
                        className={`inline-flex h-9 w-16 items-center justify-center rounded-lg border text-xs font-bold transition-colors ${
                          val === 'S'
                            ? 'border-[#0A192F] bg-[#0A192F] text-white'
                            : 'border-slate-300 bg-white text-slate-600 hover:border-[#0A192F]/60'
                        }`}
                      >
                        S
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function NumberedListView({ stimulus }: { stimulus: NumberedListStimulus }) {
  return (
    <div className="space-y-4">
      <p className="text-[15.5px] sm:text-base leading-[1.7] text-[#0A192F]/90">
        {stimulus.leadParagraph}
      </p>
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        {stimulus.listTitle && (
          <div className="mb-3 text-xs font-semibold tracking-wide text-slate-500">
            {stimulus.listTitle}
          </div>
        )}
        <ol className="divide-y divide-slate-100">
          {stimulus.items.map((item) => (
            <li
              key={item.num}
              className="flex items-start gap-3.5 py-2.5 first:pt-0 last:pb-0"
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#0A192F] font-mono text-xs font-bold text-white tabular-nums">
                {item.num}
              </span>
              <span className="text-[15px] leading-relaxed text-[#0A192F]">
                {item.text}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function ArtificialLanguageView({
  stimulus,
}: {
  stimulus: ArtificialLanguageStimulus;
}) {
  return (
    <div className="space-y-4">
      <p className="text-[15.5px] sm:text-base leading-[1.7] text-[#0A192F]/90">
        {stimulus.leadText}
      </p>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="overflow-x-auto clean-scroll">
          <table className="w-full min-w-[460px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-[#0A192F] text-white">
                <th className="px-4 py-2.5 font-semibold">Bahasa Indonesia</th>
                <th className="px-4 py-2.5 font-semibold">Kode Bahasa Buatan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {stimulus.examples.map((ex, i) => (
                <tr key={i} className="hover:bg-[#F4F7FC]/70">
                  <td className="px-4 py-3 text-[15px] font-medium text-[#0A192F]">
                    {ex.phrase}
                  </td>
                  <td className="px-4 py-3 font-mono text-[14.5px] font-medium text-[#0052D4]">
                    {ex.translation}
                  </td>
                </tr>
              ))}
              <tr className="bg-[#06B6D4]/8">
                <td className="px-4 py-3 text-[15px] font-bold text-[#0A192F]">
                  {stimulus.targetPhrase}
                </td>
                <td className="px-4 py-3 font-mono text-sm font-semibold text-[#0284C7]">
                  ?
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function GroupedBarChartView({ stimulus }: { stimulus: GroupedBarStimulus }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const svgW = 680;
  const svgH = 340;
  const padL = 62;
  const padR = 24;
  const padT = 32;
  const padB = 58;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const ticks: number[] = [];
  for (let v = 0; v <= stimulus.yMax; v += stimulus.yStep) ticks.push(v);

  const groupW = plotW / stimulus.categories.length;
  const barW = Math.min(34, groupW * 0.3);
  const barGap = 8;

  return (
    <div className="space-y-4">
      <p className="text-[15.5px] sm:text-base leading-[1.7] text-[#0A192F]/90">
        {stimulus.leadText}
      </p>

      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-sm font-bold text-[#0A192F]">
            {stimulus.chartTitle}
          </h3>
          <div className="flex items-center gap-4 text-xs font-medium text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span
                className="inline-block h-3 w-3 rounded-xs bg-[#0A192F]"
                aria-hidden="true"
              />
              {stimulus.seriesAName}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="inline-block h-3 w-3 rounded-xs bg-[#06B6D4]"
                aria-hidden="true"
              />
              {stimulus.seriesBName}
            </span>
          </div>
        </div>

        <div className="w-full overflow-x-auto clean-scroll">
          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            className="w-full min-w-[460px] h-auto select-none"
            role="img"
            aria-label={stimulus.chartTitle}
          >
            {/* Horizontal grid lines */}
            {ticks.map((t) => {
              const y = padT + plotH - (t / stimulus.yMax) * plotH;
              return (
                <g key={t}>
                  <line
                    x1={padL}
                    x2={svgW - padR}
                    y1={y}
                    y2={y}
                    stroke={t === 0 ? '#0A192F' : '#E2E8F0'}
                    strokeWidth={t === 0 ? 1.5 : 1}
                    strokeDasharray={t === 0 ? undefined : '4 4'}
                  />
                  <text
                    x={padL - 10}
                    y={y + 4}
                    textAnchor="end"
                    fontSize="11.5"
                    fill="#475569"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {t}
                  </text>
                </g>
              );
            })}

            {/* Y axis label */}
            <text
              x={16}
              y={padT + plotH / 2}
              transform={`rotate(-90 16 ${padT + plotH / 2})`}
              textAnchor="middle"
              fontSize="12"
              fontWeight="600"
              fill="#0A192F"
            >
              {stimulus.yLabel}
            </text>

            {/* Bars */}
            {stimulus.categories.map((cat, idx) => {
              const cx = padL + groupW * idx + groupW / 2;
              const hA = (cat.seriesA / stimulus.yMax) * plotH;
              const hB = (cat.seriesB / stimulus.yMax) * plotH;
              const xA = cx - barW - barGap / 2;
              const xB = cx + barGap / 2;
              const yA = padT + plotH - hA;
              const yB = padT + plotH - hB;
              const active = hoveredIdx === idx;

              return (
                <g
                  key={cat.label}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="cursor-pointer"
                >
                  {active && (
                    <rect
                      x={padL + groupW * idx + 6}
                      y={padT}
                      width={groupW - 12}
                      height={plotH}
                      rx={8}
                      fill="#0052D4"
                      opacity={0.05}
                    />
                  )}
                  <rect
                    x={xA}
                    y={yA}
                    width={barW}
                    height={hA}
                    rx={4}
                    fill="#0A192F"
                    opacity={hoveredIdx === null || active ? 1 : 0.6}
                  />
                  <text
                    x={xA + barW / 2}
                    y={yA - 6}
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="600"
                    fill="#0A192F"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {cat.seriesA}
                  </text>

                  <rect
                    x={xB}
                    y={yB}
                    width={barW}
                    height={hB}
                    rx={4}
                    fill="#06B6D4"
                    opacity={hoveredIdx === null || active ? 1 : 0.6}
                  />
                  <text
                    x={xB + barW / 2}
                    y={yB - 6}
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="600"
                    fill="#0284C7"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {cat.seriesB}
                  </text>

                  <text
                    x={cx}
                    y={padT + plotH + 22}
                    textAnchor="middle"
                    fontSize="12.5"
                    fontWeight="600"
                    fill="#0A192F"
                  >
                    {cat.label}
                  </text>
                </g>
              );
            })}

            {/* X axis label */}
            <text
              x={padL + plotW / 2}
              y={svgH - 12}
              textAnchor="middle"
              fontSize="12"
              fontWeight="600"
              fill="#475569"
            >
              {stimulus.xLabel}
            </text>
          </svg>
        </div>

        <p className="mt-2 text-xs text-slate-500">
          {hoveredIdx !== null
            ? `${stimulus.categories[hoveredIdx].label}: ${stimulus.seriesAName} ${stimulus.categories[hoveredIdx].seriesA} ${stimulus.unitLabel} · ${stimulus.seriesBName} ${stimulus.categories[hoveredIdx].seriesB} ${stimulus.unitLabel}`
            : `Arahkan kursor ke batang untuk menyorot pasangan nilai (${stimulus.unitLabel}).`}
        </p>
      </div>
    </div>
  );
}

function ScatterPlotView({ stimulus }: { stimulus: ScatterPlotStimulus }) {
  const [activeLabel, setActiveLabel] = useState<string | null>(null);
  const svgW = 680;
  const svgH = 350;
  const padL = 62;
  const padR = 28;
  const padT = 28;
  const padB = 56;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const xTicks = [0, 1, 2, 3, 4, 5];
  const yTicks = [0, 16, 32, 48, 64, 80];

  const xToPx = (x: number) => padL + (x / stimulus.xMax) * plotW;
  const yToPx = (y: number) => padT + plotH - (y / stimulus.yMax) * plotH;

  const activePoint = stimulus.points.find((p) => p.label === activeLabel);

  return (
    <div className="space-y-4">
      <p className="text-[15.5px] sm:text-base leading-[1.7] text-[#0A192F]/90">
        {stimulus.leadText}
      </p>

      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-[#0A192F]">
            {stimulus.chartTitle}
          </h3>
          <span className="text-xs text-slate-500">
            Sentuh atau sorot titik untuk melihat garis asal (0,0)
          </span>
        </div>

        <div className="w-full overflow-x-auto clean-scroll">
          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            className="w-full min-w-[460px] h-auto select-none"
            role="img"
            aria-label={stimulus.chartTitle}
          >
            {/* Grid */}
            {yTicks.map((t) => {
              const py = yToPx(t);
              return (
                <g key={`y-${t}`}>
                  <line
                    x1={padL}
                    x2={svgW - padR}
                    y1={py}
                    y2={py}
                    stroke={t === 0 ? '#0A192F' : '#E2E8F0'}
                    strokeWidth={t === 0 ? 1.5 : 1}
                    strokeDasharray={t === 0 ? undefined : '4 4'}
                  />
                  <text
                    x={padL - 10}
                    y={py + 4}
                    textAnchor="end"
                    fontSize="11.5"
                    fill="#475569"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {t}
                  </text>
                </g>
              );
            })}

            {xTicks.map((t) => {
              const px = xToPx(t);
              return (
                <g key={`x-${t}`}>
                  <line
                    x1={px}
                    x2={px}
                    y1={padT}
                    y2={padT + plotH}
                    stroke={t === 0 ? '#0A192F' : '#E2E8F0'}
                    strokeWidth={t === 0 ? 1.5 : 1}
                    strokeDasharray={t === 0 ? undefined : '4 4'}
                  />
                  <text
                    x={px}
                    y={padT + plotH + 20}
                    textAnchor="middle"
                    fontSize="11.5"
                    fill="#475569"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {t}
                  </text>
                </g>
              );
            })}

            {/* Axis Titles */}
            <text
              x={16}
              y={padT + plotH / 2}
              transform={`rotate(-90 16 ${padT + plotH / 2})`}
              textAnchor="middle"
              fontSize="12"
              fontWeight="600"
              fill="#0A192F"
            >
              {stimulus.yLabel}
            </text>
            <text
              x={padL + plotW / 2}
              y={svgH - 12}
              textAnchor="middle"
              fontSize="12"
              fontWeight="600"
              fill="#0A192F"
            >
              {stimulus.xLabel}
            </text>

            {/* Active slope ray from origin (no hint given—only follows hovered/tapped dot) */}
            {activePoint && (
              <line
                x1={xToPx(0)}
                y1={yToPx(0)}
                x2={xToPx(activePoint.x)}
                y2={yToPx(activePoint.y)}
                stroke="#06B6D4"
                strokeWidth={2}
                strokeDasharray="6 4"
              />
            )}

            {/* Data points */}
            {stimulus.points.map((pt) => {
              const cx = xToPx(pt.x);
              const cy = yToPx(pt.y);
              const isActive = activeLabel === pt.label;
              const coordLabel = `(${String(pt.x).replace('.', ',')}; ${pt.y})`;
              return (
                <g
                  key={pt.label}
                  className="cursor-pointer"
                  onMouseEnter={() => setActiveLabel(pt.label)}
                  onMouseLeave={() => setActiveLabel(null)}
                  onClick={() =>
                    setActiveLabel((prev) => (prev === pt.label ? null : pt.label))
                  }
                >
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isActive ? 14 : 10}
                    fill="#0052D4"
                    opacity={0.14}
                  />
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isActive ? 7.5 : 6}
                    fill={isActive ? '#06B6D4' : '#0052D4'}
                    stroke="#FFFFFF"
                    strokeWidth={2}
                  />
                  <text
                    x={cx + 12}
                    y={cy - 8}
                    fontSize="12"
                    fontWeight="700"
                    fill="#0A192F"
                  >
                    {pt.label}{' '}
                    <tspan
                      fontSize="11"
                      fontWeight="500"
                      fill="#475569"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {coordLabel}
                    </tspan>
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <p className="mt-2 text-xs text-slate-500">
          {activePoint
            ? `Kendaraan ${activePoint.label}: Waktu ${String(activePoint.x).replace('.', ',')} jam · Jarak ${activePoint.y} km`
            : 'Koordinat ditulis sebagai (Waktu dalam jam; Jarak dalam km).'}
        </p>
      </div>
    </div>
  );
}

function DataTableView({ stimulus }: { stimulus: DataTableStimulus }) {
  return (
    <div className="space-y-4">
      <p className="text-[15.5px] sm:text-base leading-[1.7] text-[#0A192F]/90">
        {stimulus.leadText}
      </p>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/80 px-4 py-2.5">
          <h3 className="text-sm font-bold text-[#0A192F]">
            {stimulus.tableTitle}
          </h3>
          {stimulus.unitNote && (
            <span className="text-xs text-slate-500">{stimulus.unitNote}</span>
          )}
        </div>

        <div className="overflow-x-auto clean-scroll">
          <table className="w-full min-w-[440px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-[#0A192F] text-white">
                <th className="px-4 py-3 font-semibold">{stimulus.rowHeader}</th>
                {stimulus.columns.map((col) => (
                  <th
                    key={col}
                    className="px-4 py-3 text-right font-mono font-semibold tabular-nums"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {stimulus.rows.map((row) => (
                <tr key={row.name} className="hover:bg-[#F4F7FC]/70">
                  <td className="px-4 py-3 font-semibold text-[#0A192F]">
                    {row.name}
                  </td>
                  {row.values.map((val, i) => (
                    <td
                      key={i}
                      className="px-4 py-3 text-right font-mono text-[14.5px] text-slate-700 tabular-nums"
                    >
                      {val}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function MultiLineChartView({ stimulus }: { stimulus: MultiLineStimulus }) {
  const [hoveredCol, setHoveredCol] = useState<number | null>(null);
  const svgW = 680;
  const svgH = 350;
  const padL = 56;
  const padR = 28;
  const padT = 30;
  const padB = 56;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const ticks: number[] = [];
  for (let v = 0; v <= stimulus.yMax; v += stimulus.yStep) ticks.push(v);

  const xCount = stimulus.xLabels.length;
  const xToPx = (idx: number) =>
    xCount <= 1 ? padL + plotW / 2 : padL + (idx / (xCount - 1)) * plotW;
  const yToPx = (val: number) => padT + plotH - (val / stimulus.yMax) * plotH;

  const renderMarker = (
    marker: 'circle' | 'diamond' | 'square',
    cx: number,
    cy: number,
    color: string,
    active: boolean
  ) => {
    const size = active ? 6 : 4.8;
    if (marker === 'square') {
      return (
        <rect
          x={cx - size}
          y={cy - size}
          width={size * 2}
          height={size * 2}
          fill={color}
          stroke="#FFFFFF"
          strokeWidth={1.8}
        />
      );
    }
    if (marker === 'diamond') {
      const s = size * 1.25;
      return (
        <polygon
          points={`${cx},${cy - s} ${cx + s},${cy} ${cx},${cy + s} ${cx - s},${cy}`}
          fill={color}
          stroke="#FFFFFF"
          strokeWidth={1.8}
        />
      );
    }
    return (
      <circle
        cx={cx}
        cy={cy}
        r={size}
        fill={color}
        stroke="#FFFFFF"
        strokeWidth={1.8}
      />
    );
  };

  return (
    <div className="space-y-4">
      <p className="text-[15.5px] sm:text-base leading-[1.7] text-[#0A192F]/90">
        {stimulus.leadText}
      </p>

      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-sm font-bold text-[#0A192F]">
            {stimulus.chartTitle}
          </h3>
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-700">
            {stimulus.series.map((s) => (
              <span key={s.name} className="inline-flex items-center gap-1.5">
                <svg width="20" height="10" aria-hidden="true">
                  <line
                    x1="0"
                    y1="5"
                    x2="20"
                    y2="5"
                    stroke={s.color}
                    strokeWidth="2.5"
                    strokeDasharray={s.dash}
                  />
                  {renderMarker(s.marker, 10, 5, s.color, false)}
                </svg>
                {s.name}
              </span>
            ))}
          </div>
        </div>

        <div className="w-full overflow-x-auto clean-scroll">
          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            className="w-full min-w-[460px] h-auto select-none"
            role="img"
            aria-label={stimulus.chartTitle}
          >
            {/* Horizontal grid */}
            {ticks.map((t) => {
              const py = yToPx(t);
              return (
                <g key={t}>
                  <line
                    x1={padL}
                    x2={svgW - padR}
                    y1={py}
                    y2={py}
                    stroke={t === 0 ? '#0A192F' : '#E2E8F0'}
                    strokeWidth={t === 0 ? 1.5 : 1}
                    strokeDasharray={t === 0 ? undefined : '4 4'}
                  />
                  <text
                    x={padL - 10}
                    y={py + 4}
                    textAnchor="end"
                    fontSize="11.5"
                    fill="#475569"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {t}
                  </text>
                </g>
              );
            })}

            {/* Vertical guide on hovered day */}
            {hoveredCol !== null && (
              <line
                x1={xToPx(hoveredCol)}
                x2={xToPx(hoveredCol)}
                y1={padT}
                y2={padT + plotH}
                stroke="#0052D4"
                strokeWidth={1.5}
                strokeDasharray="4 4"
                opacity={0.45}
              />
            )}

            {/* Axis Titles */}
            <text
              x={16}
              y={padT + plotH / 2}
              transform={`rotate(-90 16 ${padT + plotH / 2})`}
              textAnchor="middle"
              fontSize="12"
              fontWeight="600"
              fill="#0A192F"
            >
              {stimulus.yLabel}
            </text>
            <text
              x={padL + plotW / 2}
              y={svgH - 12}
              textAnchor="middle"
              fontSize="12"
              fontWeight="600"
              fill="#475569"
            >
              {stimulus.xLabel}
            </text>

            {/* Lines */}
            {stimulus.series.map((s) => {
              const pts = s.values
                .map((v, i) => `${xToPx(i)},${yToPx(v)}`)
                .join(' ');
              return (
                <g key={s.name}>
                  <polyline
                    points={pts}
                    fill="none"
                    stroke={s.color}
                    strokeWidth={2.5}
                    strokeDasharray={s.dash}
                    strokeLinejoin="round"
                  />
                  {s.values.map((v, i) => {
                    const cx = xToPx(i);
                    const cy = yToPx(v);
                    const active = hoveredCol === i;
                    const otherVals = stimulus.series
                      .filter((o) => o.name !== s.name)
                      .map((o) => o.values[i]);
                    const hasHigherClose = otherVals.some(
                      (ov) => ov > v && ov - v <= 2.5
                    );
                    const hasLowerClose = otherVals.some(
                      (ov) => v > ov && v - ov <= 2.5
                    );
                    let labelY = cy - 11;
                    let labelX = cx;
                    if (s.marker === 'square') {
                      labelY = cy + 16;
                    } else if (s.marker === 'diamond') {
                      if (hasHigherClose && hasLowerClose) {
                        labelX = cx + 16;
                        labelY = cy + 4;
                      } else if (hasHigherClose) {
                        labelY = cy + 16;
                      } else {
                        labelY = cy - 12;
                      }
                    } else if (hasHigherClose) {
                      labelY = cy - 13;
                    }
                    return (
                      <g key={`${s.name}-${i}`}>
                        {renderMarker(s.marker, cx, cy, s.color, active)}
                        <text
                          x={labelX}
                          y={labelY}
                          textAnchor="middle"
                          fontSize="10.5"
                          fontWeight="700"
                          fill={s.color}
                          stroke="#FFFFFF"
                          strokeWidth="3.5"
                          paintOrder="stroke"
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {v}
                        </text>
                      </g>
                    );
                  })}
                </g>
              );
            })}

            {/* X labels & interactive hover hit zones */}
            {stimulus.xLabels.map((lbl, i) => {
              const cx = xToPx(i);
              const hitW = plotW / Math.max(xCount - 1, 1);
              return (
                <g
                  key={lbl}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredCol(i)}
                  onMouseLeave={() => setHoveredCol(null)}
                  onClick={() => setHoveredCol((prev) => (prev === i ? null : i))}
                >
                  <rect
                    x={cx - hitW / 2}
                    y={padT}
                    width={hitW}
                    height={plotH + 30}
                    fill="transparent"
                  />
                  <text
                    x={cx}
                    y={padT + plotH + 22}
                    textAnchor="middle"
                    fontSize="12.5"
                    fontWeight={hoveredCol === i ? '700' : '600'}
                    fill={hoveredCol === i ? '#0052D4' : '#0A192F'}
                  >
                    {lbl}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <p className="mt-2 text-xs text-slate-500">
          {hoveredCol !== null
            ? `${stimulus.xLabels[hoveredCol]}: ${stimulus.series
                .map((s) => `${s.name} ${s.values[hoveredCol]}`)
                .join(' · ')} unit`
            : 'Sentuh atau arahkan kursor ke salah satu hari untuk membaca ketiga nilai secara berdampingan.'}
        </p>
      </div>
    </div>
  );
}

export function StimulusRenderer({
  stimulus,
  scratchpad,
  onScratchpadToggle,
}: StimulusRendererProps) {
  switch (stimulus.type) {
    case 'paragraph':
      return (
        <div className="space-y-3.5">
          {stimulus.paragraphs.map((p, idx) => (
            <p
              key={idx}
              className="text-[15.5px] sm:text-base leading-[1.75] text-[#0A192F]/92"
            >
              {p}
            </p>
          ))}
        </div>
      );
    case 'table-bs':
      return (
        <TableBSView
          stimulus={stimulus}
          scratchpad={scratchpad}
          onScratchpadToggle={onScratchpadToggle}
        />
      );
    case 'numbered-list':
      return <NumberedListView stimulus={stimulus} />;
    case 'artificial-language':
      return <ArtificialLanguageView stimulus={stimulus} />;
    case 'grouped-bar':
      return <GroupedBarChartView stimulus={stimulus} />;
    case 'scatter-plot':
      return <ScatterPlotView stimulus={stimulus} />;
    case 'data-table':
      return <DataTableView stimulus={stimulus} />;
    case 'multi-line':
      return <MultiLineChartView stimulus={stimulus} />;
  }
}
