interface DataPoint {
  label: string;
  value: number;
}

interface CustomRadarProps {
  data: DataPoint[];
  size?: number;
  color?: string;
  fillOpacity?: number;
  max?: number;
  showLabels?: boolean;
  labelSize?: number;
}

export function CustomRadar({
  data,
  size = 200,
  color = '#6366f1',
  fillOpacity = 0.15,
  max = 100,
  showLabels = true,
  labelSize = 11,
}: CustomRadarProps) {
  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.38;
  const levels = 4;
  const n = data.length;

  const getPoint = (i: number, r: number) => {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  };

  const gridLines = Array.from({ length: levels }, (_, l) => {
    const r = (radius * (l + 1)) / levels;
    const points = Array.from({ length: n }, (_, i) => {
      const p = getPoint(i, r);
      return `${p.x},${p.y}`;
    }).join(' ');
    return <polygon key={`grid-${l}`} points={points} fill="none" stroke="#e2e8f0" strokeWidth={1} />;
  });

  const axes = Array.from({ length: n }, (_, i) => {
    const p = getPoint(i, radius);
    return <line key={`axis-${i}`} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="#e2e8f0" strokeWidth={1} />;
  });

  const dataPoints = data.map((d, i) => {
    const r = (d.value / max) * radius;
    return getPoint(i, r);
  });
  const dataPolygon = dataPoints.map((p) => `${p.x},${p.y}`).join(' ');

  const labels = showLabels
    ? data.map((d, i) => {
        const p = getPoint(i, radius + 18);
        return (
          <text
            key={`label-${i}`}
            x={p.x}
            y={p.y}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="#64748b"
            fontSize={labelSize}
          >
            {d.label}
          </text>
        );
      })
    : null;

  return (
    <svg width="100%" height="100%" viewBox={`0 0 ${size} ${size}`}>
      {gridLines}
      {axes}
      <polygon points={dataPolygon} fill={color} fillOpacity={fillOpacity} stroke={color} strokeWidth={2} />
      {dataPoints.map((p, i) => (
        <circle key={`dot-${i}`} cx={p.x} cy={p.y} r={3} fill={color} />
      ))}
      {labels}
    </svg>
  );
}
