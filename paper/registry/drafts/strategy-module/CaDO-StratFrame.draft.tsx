import Rail from 'paper:components/Ca25';
import TopBar from 'paper:components/Ca2I';
import StatusStrip from 'paper:components/Ca2K';
import PhoneStatusBar from 'paper:components/Ca55';
import PhoneTopBar from 'paper:components/Ca32';
import PhoneBottomBar from 'paper:components/Ca33';

const T = {
  dark: { canvas: 'var(--color-dark-canvas)', surface: 'var(--color-dark-surface)', line: 'var(--color-dark-line)', text3: 'var(--color-dark-text-3)', accent: 'var(--color-dark-accent)', rule: 'solid', scrim: 'rgba(0, 0, 0, 0.6)' },
  light: { canvas: 'var(--color-light-canvas)', surface: 'var(--color-light-surface)', line: 'var(--color-light-line)', text3: 'var(--color-light-text-3)', accent: 'var(--color-light-accent)', rule: 'solid', scrim: 'rgba(15, 15, 15, 0.4)' },
  analyzer: { canvas: 'var(--color-analyzer-canvas)', surface: 'var(--color-analyzer-surface)', line: 'var(--color-analyzer-line)', text3: 'var(--color-analyzer-text-3)', accent: 'var(--color-analyzer-accent)', rule: 'dashed', scrim: 'rgba(0, 12, 18, 0.62)' },
};

function hatch(w) {
  let s = '';
  for (let x = -6; x < w + 6; x += 6) s += 'M' + x + ' 5L' + (x + 6) + ' -1';
  return s;
}

// Tablet (1024 landscape, rail held at 56) and phone (390) frame for the strategy pages.
// The page is drawn whole: the body takes its natural height, so the board grows past the fold.
// The rail is fixed to the viewport, so it is drawn for the first screen and its hairline runs on.
// Overlays sit at the frame root over the rail, bars and status strip.
export default function StratFrame({
  theme = 'dark',
  device = 'tablet',
  title = 'Strategies',
  breadcrumb = '',
  fixed = false,
  overlayMode = 'none',
  fold = true,
  children = (
    <div layer-name="Page body placeholder" style={{ display: 'flex', padding: 12, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: 'var(--color-dark-text-3)' }}>Page body</div>
  ),
  overlay,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  device?: 'tablet' | 'phone';
  /** Top bar title. */
  title?: string;
  /** Parent pages, separated by " / " (tablet top bar only). */
  breadcrumb?: string;
  /** One screen tall (dialogs, sheets, loading): the frame is the viewport and the page under it is cut at its foot. */
  fixed?: boolean;
  /** dialog: scrim over the whole viewport, dialog centred. sheet: scrim, sheet at the foot. toast: top right on tablet, centred under the top bar on phone. */
  overlayMode?: 'none' | 'dialog' | 'sheet' | 'toast';
  /** Shows the fold line at the end of the first screen. */
  fold?: boolean;
  children?: JSX.Element;
  /** Dialog, sheet or toast stack, placed at the frame root. */
  overlay?: JSX.Element;
}) {
  const c = T[theme];
  const draft = theme === 'analyzer';
  const phone = device === 'phone';
  const W = phone ? 390 : 1024;
  const VH = phone ? 844 : 768;
  const hair = '1px ' + c.rule + ' ' + c.line;
  const grow = fixed ? { flex: 1, minHeight: 0, overflow: 'hidden' } : { flex: '1 0 auto' };
  const tape = draft ? (
    <svg layer-name="Draft tape" width={W} height="4" viewBox={'0 0 ' + W + ' 4'} style={{ flexShrink: 0, display: 'block', background: c.canvas }}>
      <path d={hatch(W)} stroke={c.accent} strokeWidth="1.5" fill="none" />
    </svg>
  ) : null;

  const frame = phone ? (
    <div layer-name="Phone frame" style={{ display: 'flex', flexDirection: 'column', width: W, minHeight: VH, height: fixed ? VH : undefined, flexShrink: 0, background: c.canvas, overflow: 'hidden' }}>
      <PhoneStatusBar theme={theme} time="9:41" />
      {tape}
      <PhoneTopBar theme={theme} title={title} />
      <div layer-name="Page body" style={{ display: 'flex', flexDirection: 'column', background: c.surface, ...grow }}>{children}</div>
      <PhoneBottomBar theme={theme} current="menu" />
    </div>
  ) : (
    <div layer-name="Tablet frame" style={{ display: 'flex', flexDirection: 'column', width: W, minHeight: VH, height: fixed ? VH : undefined, flexShrink: 0, background: c.canvas, overflow: 'hidden' }}>
      {tape}
      <div layer-name="Frame" style={{ display: 'flex', alignItems: 'stretch', ...(fixed ? { flex: 1, minHeight: 0 } : { flex: '1 0 auto' }) }}>
        <div layer-name="Rail column" style={{ display: 'flex', flexDirection: 'column', width: 56, flexShrink: 0 }}>
          <Rail theme={theme} state="collapsed" current="strategy" height={VH - (draft ? 4 : 0)} />
          <div layer-name="Rail hairline" style={{ flex: 1, borderRight: hair }} />
        </div>
        <div layer-name="Main column" style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 }}>
          <TopBar theme={theme} title={title} breadcrumb={breadcrumb} titleWidth={320} search="default" update="none" showBroker />
          <div layer-name="Page body" style={{ display: 'flex', flexDirection: 'column', background: c.surface, ...grow }}>{children}</div>
          <StatusStrip theme={theme} density="compact" />
        </div>
      </div>
    </div>
  );

  const top = phone ? 62 + (draft ? 4 : 0) + 48 + 8 : (draft ? 4 : 0) + 48 + 16;
  const layer = overlayMode === 'dialog' ? (
    <div layer-name="Scrim" style={{ position: 'absolute', left: 0, top: 0, width: W, height: VH, zIndex: 8, background: c.scrim, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{overlay}</div>
  ) : overlayMode === 'sheet' ? (
    <div layer-name="Scrim" style={{ position: 'absolute', left: 0, top: 0, width: W, height: VH, zIndex: 8, background: c.scrim, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>{overlay}</div>
  ) : overlayMode === 'toast' ? (
    <div layer-name="Toasts" style={{ position: 'absolute', zIndex: 8, top, ...(phone ? { left: 0, width: W, alignItems: 'center' } : { right: 16, alignItems: 'flex-end' }), display: 'flex', flexDirection: 'column', gap: 8 }}>{overlay}</div>
  ) : null;

  return (
    <div layer-name={phone ? 'Strategy page, phone' : 'Strategy page, tablet'} style={{ position: 'relative', display: 'flex', flexDirection: 'column', width: W, flexShrink: 0, background: c.canvas }}>
      {frame}
      {layer}
      {fold && (
        <div layer-name="Fold line" style={{ position: 'absolute', zIndex: 10, left: 0, right: 0, top: VH - 17, height: 17, boxSizing: 'border-box', borderBottom: '1px dashed ' + c.text3, display: 'flex', justifyContent: phone ? 'flex-end' : 'center', alignItems: 'flex-start' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text3, background: c.canvas, padding: '0 8px' }}>{'Fold ' + VH}</div>
        </div>
      )}
    </div>
  );
}
