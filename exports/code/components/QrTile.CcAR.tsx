export default function QrTile({
  size = 192,
  seed = 7, style,
}: {
  /**
   * QR edge. The tile adds 16 padding on every side.
   * @unit px
   */
  size?: number;
  /** Changes the placeholder module field. Never a scannable secret. */
  seed?: number;
} & { style?: React.CSSProperties }) {
  const n = 29;
  const u = size / n;
  let s = seed * 9301 + 49297;
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  const inFinder = (x, y) => (x < 8 && y < 8) || (x >= n - 8 && y < 8) || (x < 8 && y >= n - 8);
  let d = '';
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      if (inFinder(x, y)) continue;
      const timing = (x === 6 || y === 6) ? (x + y) % 2 === 0 : rnd() < 0.48;
      if (timing) d += 'M' + x + ' ' + y + 'h1v1h-1z';
    }
  }
  const finder = (fx, fy, k) => (
    <g key={k}>
      <path d={'M' + fx + ' ' + fy + 'h7v7h-7z M' + (fx + 1) + ' ' + (fy + 1) + 'v5h5v-5z'} fill="var(--color-light-text)" fillRule="evenodd" />
      <path d={'M' + (fx + 2) + ' ' + (fy + 2) + 'h3v3h-3z'} fill="var(--color-light-text)" />
    </g>
  );
  return (
    <div layer-name="QR tile" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, width: size + 32, height: size + 32, padding: 16, borderRadius: 8, background: 'var(--color-light-surface)', border: '1px solid var(--color-light-line)', ...style }}>
      <svg layer-name="QR placeholder" width={size} height={size} viewBox={'0 0 ' + n + ' ' + n} shapeRendering="crispEdges" style={{ display: 'block' }}>
        <path d={d} fill="var(--color-light-text)" />
        {finder(0, 0, 'a')}
        {finder(n - 7, 0, 'b')}
        {finder(0, n - 7, 'c')}
      </svg>
    </div>
  );
}
