const T = {
  dark: { canvas: 'var(--color-dark-canvas)', text: 'var(--color-dark-text)' },
  light: { canvas: 'var(--color-light-canvas)', text: 'var(--color-light-text)' },
  analyzer: { canvas: 'var(--color-analyzer-canvas)', text: 'var(--color-analyzer-text)' },
};

function PhoneStatusBar({
  theme = 'dark',
  time = '14:35', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  time?: string;
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  return (
    <div layer-name="Status bar" style={{ display: 'flex', alignItems: 'center', gap: 154, padding: '21px 24px 19px', flexShrink: 0, background: c.canvas, ...style }}>
      <div layer-name="Time" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1 }}>
        <div style={{ color: c.text, fontFamily: 'system-ui', fontSize: 17, fontWeight: 600, textAlign: 'center', width: 'fit-content' }}>{time}</div>
      </div>
      <div layer-name="Icons" style={{ display: 'flex', flexDirection: 'column', flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <svg width="82" height="22" viewBox="0 0 82 22" style={{ flexShrink: 0 }} fill={c.text}>
          <path d="M3.7 13H2.5a1 1 0 0 0-1 1v2.5a1 1 0 0 0 1 1h1.2a1 1 0 0 0 1-1V14a1 1 0 0 0-1-1m5.2-2.5H7.7a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h1.2a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1M14.1 8h-1.2a1 1 0 0 0-1 1v7.5a1 1 0 0 0 1 1h1.2a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1m5.2-2.5h-1.2a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h1.2a1 1 0 0 0 1-1v-10a1 1 0 0 0-1-1" />
          <path fillRule="evenodd" d="M36.57 7.8c2.49 0 4.88.92 6.68 2.58.14.13.36.12.49 0l1.3-1.27a.34.34 0 0 0 0-.5 12.55 12.55 0 0 0-16.93 0 .34.34 0 0 0 0 .5l1.3 1.26c.13.13.34.14.48 0a10 10 0 0 1 6.68-2.57m0 4.22a5.4 5.4 0 0 1 3.67 1.44c.14.13.35.13.48 0l1.3-1.33a.37.37 0 0 0-.01-.52 7.9 7.9 0 0 0-10.88 0 .37.37 0 0 0 0 .52l1.29 1.32c.13.14.34.14.48 0 1-.92 2.31-1.43 3.67-1.43m2.52 2.8q0 .15-.1.28l-2.18 2.45a.3.3 0 0 1-.24.11.3.3 0 0 1-.24-.1l-2.18-2.46a.43.43 0 0 1 .01-.56 3.44 3.44 0 0 1 4.82 0 .4.4 0 0 1 .11.28" clipRule="evenodd" />
          <path fillRule="evenodd" d="M70.5 5c2.05 0 3.08 0 3.88.34a4.3 4.3 0 0 1 2.28 2.28c.34.8.34 1.83.34 3.88s0 3.08-.34 3.88a4.3 4.3 0 0 1-2.28 2.28c-.8.34-1.83.34-3.88.34h-12c-2.05 0-3.08 0-3.88-.34a4.3 4.3 0 0 1-2.28-2.28c-.34-.8-.34-1.83-.34-3.88s0-3.08.34-3.88a4.3 4.3 0 0 1 2.28-2.28C55.42 5 56.45 5 58.5 5zM58.28 6c-1.85 0-2.77 0-3.48.36a3.3 3.3 0 0 0-1.44 1.44C53 8.5 53 9.43 53 11.28v.44c0 1.85 0 2.77.36 3.48a3.3 3.3 0 0 0 1.44 1.44c.7.36 1.63.36 3.48.36h12.44c1.85 0 2.77 0 3.48-.36a3.3 3.3 0 0 0 1.44-1.44c.36-.7.36-1.63.36-3.48v-.44c0-1.85 0-2.77-.36-3.48a3.3 3.3 0 0 0-1.44-1.44C73.5 6 72.57 6 70.72 6z" clipRule="evenodd" style={{ opacity: 0.35 }} />
          <path d="M54 11c0-1.4 0-2.1.27-2.63a2.5 2.5 0 0 1 1.1-1.1C55.9 7 56.6 7 58 7h13c1.4 0 2.1 0 2.64.27q.72.37 1.09 1.1C75 8.9 75 9.6 75 11v1c0 1.4 0 2.1-.27 2.64a2.5 2.5 0 0 1-1.1 1.09C73.1 16 72.4 16 71 16H58c-1.4 0-2.1 0-2.63-.27a2.5 2.5 0 0 1-1.1-1.1C54 14.1 54 13.4 54 12z" />
          <path d="M78 9.5v4.08a2.2 2.2 0 0 0 1.33-2.04A2.2 2.2 0 0 0 78 9.5" style={{ opacity: 0.35 }} />
        </svg>
      </div>
    </div>
  );
}

const T2 = {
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
  const c = T2[theme];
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

const T3 = {
  dark: { canvas: 'var(--color-dark-canvas)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', rule: 'solid' },
  light: { canvas: 'var(--color-light-canvas)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', rule: 'solid' },
  analyzer: { canvas: 'var(--color-analyzer-canvas)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', rule: 'dashed' },
};

function PublicFooter({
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
  const c = T3[theme];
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

// Follow-up pass 18 Dec 2026: light scrim 0.5 (decision 21), as the library Dialog's scrim.
const T4 = {
  dark: { canvas: 'var(--color-dark-canvas)', surface: 'var(--color-dark-surface)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', ink: 'var(--color-dark-ink)', onInk: 'var(--color-dark-on-ink)', accent: 'var(--color-dark-accent)', rule: 'solid', scrim: 'rgba(0, 0, 0, 0.6)' },
  light: { canvas: 'var(--color-light-canvas)', surface: 'var(--color-light-surface)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', ink: 'var(--color-light-ink)', onInk: 'var(--color-light-on-ink)', accent: 'var(--color-light-accent)', rule: 'solid', scrim: 'rgba(15, 15, 15, 0.5)' },
  analyzer: { canvas: 'var(--color-analyzer-canvas)', surface: 'var(--color-analyzer-surface)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', ink: 'var(--color-analyzer-ink)', onInk: 'var(--color-analyzer-on-ink)', accent: 'var(--color-analyzer-accent)', rule: 'dashed', scrim: 'rgba(0, 12, 18, 0.62)' },
};

function hatch(w) {
  let s = '';
  for (let x = -6; x < w + 6; x += 6) s += 'M' + x + ' 5L' + (x + 6) + ' -1';
  return s;
}

export default function SignInFrame({
  theme = 'dark',
  device = 'desktop',
  layout = 'split',
  fold = 900,
  minHeight = 0,
  panelWidth = 560,
  viewport = false,
  end,
  plate = (
    <div layer-name="Plate content" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 48, lineHeight: '52px', fontWeight: 600, fontStretch: '112.5%', letterSpacing: '-0.02em', color: T4[theme].text }}>Welcome to OpenAlgo</div>
    </div>
  ),
  head,
  children = (
    <div layer-name="Panel content" style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: T4[theme].text2 }}>Panel</div>
  ),
  dock,
  overlay, style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** desktop 1440, tablet 1024 (landscape, split kept), phone 390 (status bar, stacked: head, panel, then the rest of the plate). Plate and panel start on one top line (48 under the band on desktop, 32 on tablet): pages top align their content, never centre it. Every board ends with the footer the home page ends with (owner's choice, 19 Dec), except a one-screen board. */
  device?: 'desktop' | 'tablet' | 'phone';
  /** split: context plate on the canvas ground beside a working panel on the surface. page: one full-width body on the surface. */
  layout?: 'split' | 'page';
  /**
   * Where the viewport ends, drawn as a dashed line labelled Fold (board chrome). 0 hides it. The label stands upright at the left end of the line, at reduced opacity, in the frame's left gutter on every device (a board note).
   * @unit px
   */
  fold?: number;
  /**
   * 0 uses the device height (900, 768, 844). The frame grows past it when the page is longer.
   * @unit px
   */
  minHeight?: number;
  /**
   * Split layout, desktop and tablet: width of the working panel.
   * @unit px
   */
  panelWidth?: number;
  /** One screen only: the frame is cut at the device height and the dock is pinned to its bottom (dialogs, first screen). The footer, below the first screen, is not drawn. */
  viewport?: boolean;
  /** Right end of the top band. Empty on most sign-in pages. */
  end?: JSX.Element;
  /** Split layout: the context plate (who, what, why). On the phone it follows the panel; pass null when the head holds all of it (the panel then runs to the bottom). */
  plate?: JSX.Element;
  /** Phone, split layout: the plate's head (title and lead), drawn above the panel. Empty puts the panel first, as Sign in does. */
  head?: JSX.Element;
  /** Split layout: the working panel. Page layout: the whole body. */
  children?: JSX.Element;
  /** Phone: a bar that stays at the bottom of the screen while the page scrolls (drawn at the end of the page, above the footer, or pinned in viewport mode). */
  dock?: JSX.Element;
  /** A dialog open over the page. The frame draws the scrim (light 0.5, dark 0.6, Analyzer 0.62) over the top band and the body (the status bar and the Analyzer tape stay clear) and centres the dialog in the first screen, as the app's overlay does. */
  overlay?: JSX.Element;
} & { style?: React.CSSProperties }) {
  const c = T4[theme];
  const draft = theme === 'analyzer';
  const phone = device === 'phone';
  const tablet = device === 'tablet';
  const stacked = phone;
  const w = phone ? 390 : tablet ? 1024 : 1440;
  const h = minHeight > 0 ? minHeight : phone ? 844 : tablet ? 768 : 900;
  const pad = phone ? 16 : tablet ? 32 : 64;
  const blockPad = phone ? '24px 16px' : tablet ? pad : '48px 64px 64px';
  const hair = '1px ' + c.rule + ' ' + c.line;
  const topInset = (phone ? 62 : 0) + (draft ? 4 : 0);
  const foldLabelStyle = { position: 'absolute', left: 0, top: fold - 1, boxSizing: 'border-box', width: 96, height: 12, padding: '0 6px', fontFamily: 'var(--font-mono)', fontSize: 11, lineHeight: '12px', color: c.text3, opacity: 0.6, whiteSpace: 'nowrap', transform: 'rotate(-90deg)', transformOrigin: '0 0' };
  const plateEl = plate === null ? null : (
    <div layer-name="Plate" style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', flex: stacked ? 'none' : 1, minWidth: 0, padding: blockPad, background: c.canvas, borderTop: stacked ? hair : 'none' }}>
      {plate}
    </div>
  );
  const headEl = stacked && head ? (
    <div layer-name="Plate head" style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', flexShrink: 0, width: '100%', padding: blockPad, background: c.canvas }}>
      {head}
    </div>
  ) : null;
  const panelEl = (
    <div layer-name="Panel" style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', flexShrink: 0, flexGrow: stacked && plateEl === null ? 1 : 0, width: stacked ? '100%' : panelWidth, padding: blockPad, background: c.surface, borderLeft: stacked ? 'none' : hair, borderTop: headEl ? hair : 'none' }}>
      {children}
    </div>
  );
  const dockEl = dock ? (
    <div layer-name="Pinned bar" style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', flexShrink: 0, width: w, padding: phone ? '12px 16px 34px' : '12px 32px', background: c.surface, borderTop: hair, ...(viewport ? { position: 'absolute', left: 0, bottom: 0 } : { position: 'relative' }) }}>
      {dock}
      {!viewport && (
        <div layer-name="Pinned bar note" style={{ position: 'absolute', left: phone ? 16 : 8, ...(phone ? { bottom: 7 } : { top: -21 }), padding: '2px 6px', borderRadius: 4, background: c.canvas, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'nowrap' }}>Pinned to the screen bottom</div>
      )}
    </div>
  ) : null;
  return (
    <div layer-name={'Sign-in frame, ' + device} style={{ position: 'relative', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', width: w, minHeight: h, ...(viewport ? { height: h } : {}), background: layout === 'split' ? c.canvas : c.surface, overflow: 'hidden', ...style }}>
      {phone && <PhoneStatusBar theme={theme} />}
      {draft && (
        <svg layer-name="Draft tape" width={w} height="4" viewBox={'0 0 ' + w + ' 4'} style={{ flexShrink: 0, display: 'block', background: c.canvas }}>
          <path d={hatch(w)} stroke={c.accent} strokeWidth="1.5" fill="none" />
        </svg>
      )}
      <div layer-name="Top band" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexShrink: 0, height: 48, padding: '0 ' + (phone ? 16 : 24) + 'px', background: c.canvas, borderBottom: hair }}>
        <div layer-name="Brand" style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
          <div layer-name="Logo mark placeholder" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, width: 24, height: 24, borderRadius: 4, background: c.ink }}>
            <div style={{ width: 8, height: 8, background: c.onInk, transform: 'rotate(45deg)' }} />
          </div>
          <div layer-name="Wordmark" style={{ fontFamily: 'var(--font-sans)', fontSize: 16, lineHeight: '24px', fontWeight: 600, fontStretch: '112.5%', letterSpacing: '-0.02em', color: c.text, whiteSpace: 'nowrap' }}>OpenAlgo</div>
        </div>
        <div layer-name="Band end" style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>{end}</div>
      </div>
      {layout === 'split' ? (
        <div layer-name="Body, split" style={{ flex: 1, display: 'flex', flexDirection: stacked ? 'column' : 'row', minHeight: 0 }}>
          {stacked ? <>{headEl}{panelEl}{plateEl}</> : <>{plateEl}{panelEl}</>}
        </div>
      ) : (
        <div layer-name="Body" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, background: c.surface }}>{children}</div>
      )}
      {dockEl}
      {!viewport && <PublicFooter theme={theme} version="2.0.4.3" device={device} />}
      {overlay && (
        <div layer-name="Scrim" style={{ position: 'absolute', left: 0, right: 0, top: topInset, bottom: 0, display: 'flex', flexDirection: 'column', background: c.scrim }}>
          <div layer-name="Dialog area" style={{ boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, width: '100%', height: h - topInset, padding: phone ? 16 : 32 }}>
            {overlay}
          </div>
        </div>
      )}
      {fold > 0 && !viewport && (
        <div layer-name="Fold line" style={{ position: 'absolute', left: 0, top: fold - 1, width: w, height: 1, borderTop: '1px dashed ' + c.text3 }} />
      )}
      {fold > 0 && !viewport && (
        <div layer-name="Fold label" style={foldLabelStyle}>{'Fold ' + fold}</div>
      )}
    </div>
  );
}
