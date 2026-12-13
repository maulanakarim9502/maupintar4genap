import type { SvgVisualConfig } from '../types';

export function SvgVisual({ config, compact = false }: { config: SvgVisualConfig; compact?: boolean }) {
  return (
    <figure
      className={`${
        compact ? 'my-2.5 p-2.5' : 'my-5 p-4'
      } rounded border border-slate-300 dark:border-slate-700 bg-white text-slate-900 print-avoid-break`}
    >
      <div className={`${compact ? 'mb-1.5 text-xs' : 'mb-2 text-sm'} font-bold text-slate-800`}>{config.judul}</div>
      <div className={`flex justify-center overflow-x-auto ${compact ? 'py-1' : 'py-2'}`}>
        {config.jenis === 'grid-luas' && <GridLuasSvg data={config.data} />}
        {config.jenis === 'kubus-volume' && <KubusVolumeSvg />}
        {config.jenis === 'bangun-datar' && <BangunDatarSvg />}
        {config.jenis === 'piktogram' && <PiktogramSvg data={config.data} />}
        {config.jenis === 'diagram-batang' && <DiagramBatangSvg data={config.data} />}
        {config.jenis === 'jam-analog' && <JamAnalogSvg data={config.data} />}
        {config.jenis === 'pecahan' && <PecahanSvg data={config.data} />}
      </div>
      <figcaption className={`${compact ? 'mt-1 text-[11px]' : 'mt-2 text-xs'} text-center text-slate-600`}>
        {config.keterangan} (Diagram vektor presisi).
      </figcaption>
    </figure>
  );
}

function GridLuasSvg({ data }: { data: Record<string, unknown> }) {
  const cols = Number(data.cols || 6);
  const rows = Number(data.rows || 4);
  const cell = 38;
  const padL = 42;
  const padT = 26;
  const w = padL + cols * cell + 20;
  const h = padT + rows * cell + 24;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="max-w-full h-auto" role="img" aria-label={`Grid luas ${cols} kali ${rows}`}>
      <text x={padL + (cols * cell) / 2} y={16} textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e293b">
        panjang = {cols} cm
      </text>
      <text
        x={14}
        y={padT + (rows * cell) / 2}
        textAnchor="middle"
        fontSize="12"
        fontWeight="700"
        fill="#1e293b"
        transform={`rotate(-90 14 ${padT + (rows * cell) / 2})`}
      >
        lebar = {rows} cm
      </text>
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((__, c) => {
          const num = r * cols + c + 1;
          return (
            <g key={`${r}-${c}`}>
              <rect
                x={padL + c * cell}
                y={padT + r * cell}
                width={cell}
                height={cell}
                fill={(r + c) % 2 === 0 ? '#dcfce7' : '#bbf7d0'}
                stroke="#166534"
                strokeWidth="1.5"
              />
              <text
                x={padL + c * cell + cell / 2}
                y={padT + r * cell + cell / 2 + 4}
                textAnchor="middle"
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
                fill="#14532d"
              >
                {num}
              </text>
            </g>
          );
        })
      )}
    </svg>
  );
}

function KubusVolumeSvg() {
  // Isometric 3 x 2 x 2 = 12 unit cubes
  const size = 28;
  const dx = size * 0.86;
  const dy = size * 0.5;
  const cubes: Array<{ x: number; y: number; z: number }> = [];
  for (let z = 0; z < 2; z++) {
    for (let y = 0; y < 2; y++) {
      for (let x = 0; x < 3; x++) {
        cubes.push({ x, y, z });
      }
    }
  }
  const ox = 120;
  const oy = 115;
  return (
    <svg width="290" height="170" viewBox="0 0 290 170" className="max-w-full h-auto" role="img" aria-label="Susunan 3 kali 2 kali 2 kubus satuan">
      {cubes.map(({ x, y, z }, idx) => {
        const sx = ox + (x - y) * dx;
        const sy = oy + (x + y) * dy - z * size;
        const top = `${sx},${sy - size} ${sx + dx},${sy - size + dy} ${sx},${sy - size + 2 * dy} ${sx - dx},${sy - size + dy}`;
        const left = `${sx - dx},${sy - size + dy} ${sx},${sy - size + 2 * dy} ${sx},${sy + 2 * dy - size + size} ${sx - dx},${sy + dy}`;
        const right = `${sx + dx},${sy - size + dy} ${sx},${sy - size + 2 * dy} ${sx},${sy + 2 * dy} ${sx + dx},${sy + dy}`;
        return (
          <g key={idx}>
            <polygon points={top} fill="#fde68a" stroke="#92400e" strokeWidth="1.2" />
            <polygon points={left} fill="#f59e0b" stroke="#92400e" strokeWidth="1.2" />
            <polygon points={right} fill="#d97706" stroke="#92400e" strokeWidth="1.2" />
          </g>
        );
      })}
      <text x="145" y="160" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e293b">
        3 × 2 × 2 = 12 kubus satuan
      </text>
    </svg>
  );
}

function BangunDatarSvg() {
  return (
    <svg width="520" height="115" viewBox="0 0 520 115" className="max-w-full h-auto" role="img" aria-label="Lima bangun datar dasar">
      <g transform="translate(14,14)">
        <rect x="10" y="6" width="58" height="58" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2" />
        <text x="39" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">Persegi</text>
      </g>
      <g transform="translate(105,14)">
        <rect x="4" y="14" width="84" height="48" fill="#dcfce7" stroke="#15803d" strokeWidth="2" />
        <text x="46" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">Persegi Panjang</text>
      </g>
      <g transform="translate(216,14)">
        <polygon points="10,64 10,8 70,64" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
        <rect x="10" y="54" width="10" height="10" fill="none" stroke="#b45309" strokeWidth="1.5" />
        <text x="40" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">Segitiga Siku</text>
      </g>
      <g transform="translate(314,14)">
        <polygon points="20,12 68,12 84,64 4,64" fill="#f3e8ff" stroke="#7e22ce" strokeWidth="2" />
        <text x="44" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">Trapesium</text>
      </g>
      <g transform="translate(422,14)">
        <polygon points="40,6 76,35 40,64 4,35" fill="#fee2e2" stroke="#b91c1c" strokeWidth="2" />
        <text x="40" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">Belah Ketupat</text>
      </g>
    </svg>
  );
}

function PiktogramSvg({ data }: { data: Record<string, unknown> }) {
  const rows = (data.rows as Array<[string, number]>) || [];
  const scale = Number(data.scale || 5);
  return (
    <div className="w-full max-w-md space-y-2 text-sm">
      {rows.map(([day, count]) => (
        <div key={day} className="flex items-center gap-3 border-b border-slate-200 pb-1.5">
          <span className="w-16 font-bold text-slate-800">{day}</span>
          <div className="flex flex-wrap items-center gap-1.5 flex-1">
            {Array.from({ length: count }).map((_, i) => (
              <svg key={i} width="28" height="16" viewBox="0 0 28 16" aria-hidden="true">
                <ellipse cx="11" cy="8" rx="9" ry="6" fill="#0ea5e9" stroke="#0369a1" strokeWidth="1.2" />
                <polygon points="20,8 27,2 27,14" fill="#0284c7" />
                <circle cx="7" cy="6.5" r="1.4" fill="#fff" />
              </svg>
            ))}
          </div>
          <span className="font-mono-num text-xs font-semibold text-slate-700 w-14 text-right">
            {count * scale} kg
          </span>
        </div>
      ))}
    </div>
  );
}

function DiagramBatangSvg({ data }: { data: Record<string, unknown> }) {
  const bars = (data.bars as Array<{ label: string; value: number; color: string }>) || [];
  const max = Number(data.max || 20);
  const chartH = 140;
  const barW = 52;
  const gap = 30;
  const padL = 40;
  const padT = 20;
  const w = padL + bars.length * (barW + gap) + 20;
  const h = padT + chartH + 34;

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="max-w-full h-auto" role="img" aria-label="Diagram batang data siswa">
      {[0, 5, 10, 15, 20].map((tick) => {
        const y = padT + chartH - (tick / max) * chartH;
        return (
          <g key={tick}>
            <line x1={padL} y1={y} x2={w - 10} y2={y} stroke="#cbd5e1" strokeDasharray={tick === 0 ? '' : '3 3'} />
            <text x={padL - 8} y={y + 4} textAnchor="end" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#334155">
              {tick}
            </text>
          </g>
        );
      })}
      <line x1={padL} y1={padT} x2={padL} y2={padT + chartH} stroke="#1e293b" strokeWidth="1.5" />
      <line x1={padL} y1={padT + chartH} x2={w - 10} y2={padT + chartH} stroke="#1e293b" strokeWidth="1.5" />
      {bars.map((b, i) => {
        const bh = (b.value / max) * chartH;
        const x = padL + 16 + i * (barW + gap);
        const y = padT + chartH - bh;
        return (
          <g key={b.label}>
            <rect x={x} y={y} width={barW} height={bh} fill={b.color} stroke="#0f172a" strokeWidth="1.2" />
            <text x={x + barW / 2} y={y - 5} textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">
              {b.value}
            </text>
            <text x={x + barW / 2} y={padT + chartH + 16} textAnchor="middle" fontSize="11" fontWeight="600" fill="#1e293b">
              {b.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function JamAnalogSvg({ data }: { data: Record<string, unknown> }) {
  const clocks = (data.clocks as Array<{ h: number; m: number; label: string }>) || [
    { h: 7, m: 0, label: 'Seven o’clock' },
    { h: 8, m: 30, label: 'Half past eight' },
  ];
  return (
    <div className="flex flex-wrap justify-center gap-8">
      {clocks.map((c) => {
        const minAngle = (c.m / 60) * 360 - 90;
        const hourAngle = (((c.h % 12) + c.m / 60) / 12) * 360 - 90;
        const rad = (deg: number) => (deg * Math.PI) / 180;
        const cx = 64;
        const cy = 64;
        return (
          <div key={c.label} className="text-center">
            <svg width="128" height="128" viewBox="0 0 128 128" role="img" aria-label={c.label}>
              <circle cx={cx} cy={cy} r="56" fill="#f8fafc" stroke="#1e293b" strokeWidth="3" />
              {Array.from({ length: 12 }).map((_, i) => {
                const n = i + 1;
                const a = rad(n * 30 - 90);
                return (
                  <text
                    key={n}
                    x={cx + Math.cos(a) * 43}
                    y={cy + Math.sin(a) * 43 + 4}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fill="#1e293b"
                  >
                    {n}
                  </text>
                );
              })}
              {/* Hour hand */}
              <line
                x1={cx}
                y1={cy}
                x2={cx + Math.cos(rad(hourAngle)) * 28}
                y2={cy + Math.sin(rad(hourAngle)) * 28}
                stroke="#0f172a"
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* Minute hand */}
              <line
                x1={cx}
                y1={cy}
                x2={cx + Math.cos(rad(minAngle)) * 40}
                y2={cy + Math.sin(rad(minAngle)) * 40}
                stroke="#2563eb"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx={cx} cy={cy} r="4" fill="#dc2626" />
            </svg>
            <div className="mt-1 text-xs font-bold text-slate-800">{c.label}</div>
          </div>
        );
      })}
    </div>
  );
}

function PecahanSvg({ data }: { data: Record<string, unknown> }) {
  const items = (data.items as Array<{ label?: string; num: number; den: number; color?: string }>) || [
    { label: '1/2', num: 1, den: 2, color: '#059669' },
    { label: '2/4', num: 2, den: 4, color: '#0284c7' },
    { label: '4/8', num: 4, den: 8, color: '#d97706' },
  ];
  const barW = 240;
  const barH = 28;
  const rowH = 44;
  const padL = 78;
  const w = padL + barW + 20;
  const h = items.length * rowH + 14;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="max-w-full h-auto" role="img" aria-label="Diagram pita pecahan">
      {items.map((item, r) => {
        const y = 10 + r * rowH;
        const den = Math.max(1, Number(item.den || 2));
        const num = Math.max(0, Math.min(den, Number(item.num || 0)));
        const segW = barW / den;
        const fill = item.color || '#059669';
        return (
          <g key={r}>
            <text x={padL - 10} y={y + 19} textAnchor="end" fontSize="13" fontWeight="700" fontFamily="IBM Plex Mono, monospace" fill="#0f172a">
              {item.label || `${num}/${den}`}
            </text>
            {Array.from({ length: den }).map((_, i) => (
              <rect
                key={i}
                x={padL + i * segW}
                y={y}
                width={segW}
                height={barH}
                fill={i < num ? fill : '#f1f5f9'}
                stroke="#0f172a"
                strokeWidth="1.4"
              />
            ))}
          </g>
        );
      })}
    </svg>
  );
}

