const T = {
  dark: { surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', pressed: 'var(--color-dark-pressed)', line: 'var(--color-dark-line)', text2: 'var(--color-dark-text-2)', ink: 'var(--color-dark-ink)', onInk: 'var(--color-dark-on-ink)', accent: 'var(--color-dark-accent)', onAccent: 'var(--color-dark-on-accent)', accentSoft: 'var(--color-dark-accent-soft)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', buy: 'var(--color-dark-buy)', sell: 'var(--color-dark-sell)', warning: 'var(--color-dark-warning)', info: 'var(--color-dark-info)', onFill: 'var(--color-dark-on-fill)', profitSoft: 'var(--color-dark-profit-soft)', lossSoft: 'var(--color-dark-loss-soft)', buySoft: 'var(--color-dark-buy-soft)', sellSoft: 'var(--color-dark-sell-soft)', warningSoft: 'var(--color-dark-warning-soft)' },
  light: { surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', pressed: 'var(--color-light-pressed)', line: 'var(--color-light-line)', text2: 'var(--color-light-text-2)', ink: 'var(--color-light-ink)', onInk: 'var(--color-light-on-ink)', accent: 'var(--color-light-accent)', onAccent: 'var(--color-light-on-accent)', accentSoft: 'var(--color-light-accent-soft)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', buy: 'var(--color-light-buy)', sell: 'var(--color-light-sell)', warning: 'var(--color-light-warning)', info: 'var(--color-light-info)', onFill: 'var(--color-light-on-fill)', profitSoft: 'var(--color-light-profit-soft)', lossSoft: 'var(--color-light-loss-soft)', buySoft: 'var(--color-light-buy-soft)', sellSoft: 'var(--color-light-sell-soft)', warningSoft: 'var(--color-light-warning-soft)' },
  analyzer: { surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', pressed: 'var(--color-analyzer-pressed)', line: 'var(--color-analyzer-line)', text2: 'var(--color-analyzer-text-2)', ink: 'var(--color-analyzer-ink)', onInk: 'var(--color-analyzer-on-ink)', accent: 'var(--color-analyzer-accent)', onAccent: 'var(--color-analyzer-on-accent)', accentSoft: 'var(--color-analyzer-accent-soft)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', buy: 'var(--color-analyzer-buy)', sell: 'var(--color-analyzer-sell)', warning: 'var(--color-analyzer-warning)', info: 'var(--color-analyzer-info)', onFill: 'var(--color-analyzer-on-fill)', profitSoft: 'var(--color-analyzer-profit-soft)', lossSoft: 'var(--color-analyzer-loss-soft)', buySoft: 'var(--color-analyzer-buy-soft)', sellSoft: 'var(--color-analyzer-sell-soft)', warningSoft: 'var(--color-analyzer-warning-soft)' },
};
const mix = (v, p) => 'color-mix(' + v + ' ' + p + '%, transparent)';

function Tag({
  theme = 'dark',
  label = 'NSE',
  tone = 'neutral',
  variant = 'soft',
  mono = true,
  ground = 'surface', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  label?: string;
  tone?: 'neutral' | 'accent' | 'profit' | 'loss' | 'buy' | 'sell' | 'warning' | 'info';
  /** soft: tinted ground. solid: full fill. outline: 1px outline, no ground. */
  variant?: 'soft' | 'solid' | 'outline';
  /** Mono for codes (NSE, BUY, MIS, LIMIT), sans for words. */
  mono?: boolean;
  /**
   * The ground the tag sits on. surface: a neutral soft tag fills raised. canvas (toolbar bands, top bar,
   * status strip, footers): a neutral soft tag fills surface with a 1px line, as controls on canvas do, because
   * in Live light raised (#F6F6F6) is lighter than canvas (#F5F5F5) and the tag would lose its ground
   * (owner decision 20).
   */
  ground?: 'surface' | 'canvas';
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const onCanvas = ground === 'canvas';
  const strong = { neutral: c.text2, accent: c.accent, profit: c.profit, loss: c.loss, buy: c.buy, sell: c.sell, warning: c.warning, info: c.info }[tone];
  const neutralSoft = onCanvas ? c.surface : c.raised;
  const soft = { neutral: neutralSoft, accent: c.accentSoft, profit: c.profitSoft, loss: c.lossSoft, buy: c.buySoft, sell: c.sellSoft, warning: c.warningSoft, info: mix(c.info, 16) }[tone];
  const onSolid = tone === 'neutral' ? c.onInk : tone === 'accent' ? c.onAccent : c.onFill;
  const bg = variant === 'soft' ? soft : variant === 'solid' ? (tone === 'neutral' ? c.ink : strong) : 'transparent';
  const fg = variant === 'solid' ? onSolid : strong;
  const canvasLine = variant === 'soft' && tone === 'neutral' && onCanvas;
  const border = variant === 'outline' || canvasLine ? '1px solid ' + (tone === 'neutral' ? c.line : mix(strong, 40)) : '1px solid transparent';
  return (
    <div layer-name="Tag" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxSizing: 'border-box', height: 20, padding: '0 6px', borderRadius: 4, background: bg, border, color: fg, fontFamily: mono ? 'var(--font-mono)' : 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, whiteSpace: 'nowrap', ...style }}>{label}</div>
  );
}

const T2 = {
  dark: { canvas: 'var(--color-dark-canvas)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', rule: 'solid' },
  light: { canvas: 'var(--color-light-canvas)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', rule: 'solid' },
  analyzer: { canvas: 'var(--color-analyzer-canvas)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', rule: 'dashed' },
};

export default function PublicFooter({
  theme = 'dark',
  version = '2.0.4.2',
  sessions = 0,
  device = 'desktop', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** From /auth/app-info. Empty hides the version tag, as the footer does while it loads or when the call fails. */
  version?: string;
  /** Active session count. 0 hides the entry, as the footer does today. */
  sessions?: number;
  /** desktop and tablet (1024) are one row; tablet gives each community link a 36 target. phone stacks the site line, the tagline, the version and the community links (44 targets on their own row). */
  device?: 'desktop' | 'tablet' | 'phone';
} & { style?: React.CSSProperties }) {
  const c = T2[theme];
  const desktop = device === 'desktop';
  const phone = device === 'phone';
  const gutter = desktop ? 48 : phone ? 16 : 24;
  const txt = { fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text2, whiteSpace: 'nowrap' };
  // Touch targets for the community links below desktop: 36 on tablet, 44 on phone. On the phone the footer sits on a 4 inset and each
  // link pads 12, so the first link's text lands on the 16 page gutter (the header does the same with its 44 icon buttons).
  const hit = desktop ? txt : { ...txt, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, height: phone ? 44 : 36, minWidth: phone ? 44 : 36, padding: phone ? '0 12px' : '0 8px' };
  const inset = phone ? { padding: '0 12px' } : {};
  const sep = <div style={{ flexShrink: 0, width: 1, height: 12, background: c.line }} />;
  // The footer sits on the canvas ground, so the neutral tags take the canvas fill (raised would vanish on canvas in Live light).
  const versionTag = version ? <Tag theme={theme} label={'v' + version} tone="neutral" variant="soft" mono ground="canvas" /> : null;
  const sessionsTag = sessions > 0 ? <Tag theme={theme} label={sessions + (sessions === 1 ? ' session' : ' sessions')} tone="neutral" variant="outline" mono ground="canvas" /> : null;
  const hasMeta = !!version || sessions > 0;
  return (
    <div layer-name="Public footer" style={{ boxSizing: 'border-box', display: 'flex', flexDirection: phone ? 'column' : 'row', alignItems: phone ? 'stretch' : 'center', flexShrink: 0, width: '100%', minHeight: 56, padding: phone ? '16px 4px 16px' : desktop ? '0 ' + gutter + 'px' : '0 16px 0 ' + gutter + 'px', gap: phone ? 8 : 16, background: c.canvas, borderTop: '1px ' + c.rule + ' ' + c.line, ...style }}>
      <div layer-name="Site" style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: phone ? 8 : 12, ...inset }}>
        <div layer-name="Copyright" style={txt}>Copyright 2026</div>
        {!phone && sep}
        <div layer-name="Site link" style={{ ...txt, color: c.text, fontWeight: 500, textDecoration: 'underline', textUnderlineOffset: 4 }}>www.openalgo.in</div>
        {/* No pipe before the tagline: Footer.tsx has only the gap there (gap-4), so the tagline sits 16 after the link. */}
        {!phone && <div layer-name="Tagline" style={{ ...txt, paddingLeft: 4 }}>Open Source Algo Platform for Everyone</div>}
      </div>
      {phone && <div layer-name="Tagline" style={{ ...txt, ...inset }}>Open Source Algo Platform for Everyone</div>}
      {!phone && <div layer-name="Spacer" style={{ flex: 1, minWidth: 0 }} />}
      <div layer-name="Meta and community" style={{ display: 'flex', flexDirection: phone ? 'column' : 'row', alignItems: phone ? 'flex-start' : 'center', flexWrap: phone ? 'nowrap' : 'wrap', gap: phone ? 4 : desktop ? 12 : 8 }}>
        {!phone && versionTag}
        {!phone && sessionsTag}
        {!phone && hasMeta ? sep : null}
        {phone && hasMeta ? (
          <div layer-name="Meta" style={{ display: 'flex', alignItems: 'center', gap: 8, ...inset }}>
            {versionTag}
            {sessionsTag}
          </div>
        ) : null}
        <div layer-name="Community links" style={{ display: 'flex', alignItems: 'center', gap: desktop ? 16 : 0 }}>
          <div style={hit}>GitHub</div>
          <div style={hit}>Discord</div>
          <div style={hit}>X</div>
          <div style={hit}>YouTube</div>
        </div>
      </div>
    </div>
  );
}
