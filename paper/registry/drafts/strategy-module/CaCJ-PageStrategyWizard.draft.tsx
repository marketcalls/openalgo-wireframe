import AppShell from 'paper:components/Ca39';
import PageHeader from 'paper:components/Ca2S';
import SectionPanel from 'paper:components/Ca29';
import Button from 'paper:components/CaS';
import Tag from 'paper:components/CaT';
import Field from 'paper:components/Ca1O';
import Input from 'paper:components/Ca1E';
import SelectTrigger from 'paper:components/Ca1G';
import Segmented from 'paper:components/Ca1I';
import Checkbox from 'paper:components/Ca1L';
import Radio from 'paper:components/Ca1M';
import InlineAlert from 'paper:components/Ca14';
import Dialog from 'paper:components/Ca15';
import Toast from 'paper:components/Ca13';
import Spinner from 'paper:components/CaZ';
import ErrorState from 'paper:components/Ca18';
import StrategyWizardSmall from 'paper:components/CaDS';

const T = {
  dark: { canvas: 'var(--color-dark-canvas)', surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', pressed: 'var(--color-dark-pressed)', overlay: 'var(--color-dark-overlay)', line: 'var(--color-dark-line)', lineStrong: 'var(--color-dark-line-strong)', edge: 'var(--color-dark-edge)', grid: 'var(--color-dark-grid)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', ink: 'var(--color-dark-ink)', onInk: 'var(--color-dark-on-ink)', accent: 'var(--color-dark-accent)', onAccent: 'var(--color-dark-on-accent)', accentSoft: 'var(--color-dark-accent-soft)', profit: 'var(--color-dark-profit)', loss: 'var(--color-dark-loss)', buy: 'var(--color-dark-buy)', sell: 'var(--color-dark-sell)', warning: 'var(--color-dark-warning)', info: 'var(--color-dark-info)', onFill: 'var(--color-dark-on-fill)', profitSoft: 'var(--color-dark-profit-soft)', lossSoft: 'var(--color-dark-loss-soft)', buySoft: 'var(--color-dark-buy-soft)', sellSoft: 'var(--color-dark-sell-soft)', warningSoft: 'var(--color-dark-warning-soft)', rule: 'solid', shadow: '0 16px 40px rgba(0, 0, 0, 0.6)', scrim: 'rgba(0, 0, 0, 0.6)' },
  light: { canvas: 'var(--color-light-canvas)', surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', pressed: 'var(--color-light-pressed)', overlay: 'var(--color-light-overlay)', line: 'var(--color-light-line)', lineStrong: 'var(--color-light-line-strong)', edge: 'var(--color-light-edge)', grid: 'var(--color-light-grid)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', ink: 'var(--color-light-ink)', onInk: 'var(--color-light-on-ink)', accent: 'var(--color-light-accent)', onAccent: 'var(--color-light-on-accent)', accentSoft: 'var(--color-light-accent-soft)', profit: 'var(--color-light-profit)', loss: 'var(--color-light-loss)', buy: 'var(--color-light-buy)', sell: 'var(--color-light-sell)', warning: 'var(--color-light-warning)', info: 'var(--color-light-info)', onFill: 'var(--color-light-on-fill)', profitSoft: 'var(--color-light-profit-soft)', lossSoft: 'var(--color-light-loss-soft)', buySoft: 'var(--color-light-buy-soft)', sellSoft: 'var(--color-light-sell-soft)', warningSoft: 'var(--color-light-warning-soft)', rule: 'solid', shadow: '0 16px 40px rgba(15, 15, 15, 0.14)', scrim: 'rgba(15, 15, 15, 0.5)' },
  analyzer: { canvas: 'var(--color-analyzer-canvas)', surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', pressed: 'var(--color-analyzer-pressed)', overlay: 'var(--color-analyzer-overlay)', line: 'var(--color-analyzer-line)', lineStrong: 'var(--color-analyzer-line-strong)', edge: 'var(--color-analyzer-edge)', grid: 'var(--color-analyzer-grid)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', ink: 'var(--color-analyzer-ink)', onInk: 'var(--color-analyzer-on-ink)', accent: 'var(--color-analyzer-accent)', onAccent: 'var(--color-analyzer-on-accent)', accentSoft: 'var(--color-analyzer-accent-soft)', profit: 'var(--color-analyzer-profit)', loss: 'var(--color-analyzer-loss)', buy: 'var(--color-analyzer-buy)', sell: 'var(--color-analyzer-sell)', warning: 'var(--color-analyzer-warning)', info: 'var(--color-analyzer-info)', onFill: 'var(--color-analyzer-on-fill)', profitSoft: 'var(--color-analyzer-profit-soft)', lossSoft: 'var(--color-analyzer-loss-soft)', buySoft: 'var(--color-analyzer-buy-soft)', sellSoft: 'var(--color-analyzer-sell-soft)', warningSoft: 'var(--color-analyzer-warning-soft)', rule: 'dashed', shadow: '0 16px 40px rgba(0, 10, 16, 0.6)', scrim: 'rgba(0, 12, 18, 0.62)' },
};

const MICRO = { fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', fontStretch: '90%', whiteSpace: 'nowrap' };

// The leg helpers as Wizard.tsx prints them: the risk-unit sentence, then the Trail X and Trail Y helpers, always visible.
const LEG_HELP = 'Stop, target and trail are absolute point distances. Advance the stop by Y points for every X points the leg moves in your favour. Both halves are required together. Leave both at 0 for a leg with no trailing stop.';

// Label over a control. width 100% takes an equal share of its row (flex 1).
function Lbl({ theme, c, label, width, children }) {
  const fill = width === '100%';
  return (
    <div layer-name={'Field ' + label} style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0, width: fill ? undefined : width, flex: fill ? 1 : 'none', flexShrink: fill ? 1 : 0 }} $id="cp">
      <div style={{ ...MICRO, color: c.text3 }} $id="cq">{label}</div>
      {children}
    </div>
  );
}

// One batch leg: two lines of controls, then its helper line.
function LegBatch({ theme, c, n, leg, desk = false, exp = 'date' }) {
  const pct = leg.unit === '%';
  // Desktop only: the line under the expiry rank says what the rank resolved to.
  const expLine = exp === 'error' ? (
    <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.loss, whiteSpace: 'nowrap' }} $id="kY">could not resolve</div>
  ) : exp === 'unlisted' ? (
    <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.warning, whiteSpace: 'nowrap' }} $id="kZ">not listed</div>
  ) : (
    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text3, whiteSpace: 'nowrap' }} $id="la">29-DEC-26</div>
  );
  return (
    <div layer-name={'Leg ' + n} style={{ display: 'flex', flexDirection: 'column', gap: 12, boxSizing: 'border-box', padding: 16, borderBottom: '1px solid ' + c.line }} $id="cr">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 24 }} $id="cs">
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 600, color: c.text }} $id="ct">{'Leg ' + n}</div>
        <Button theme={theme} variant="ghost" size={24} label="Remove" $id="cu" />
      </div>
      <div style={{ display: 'flex', gap: desk ? 8 : 12, alignItems: desk ? 'flex-start' : 'flex-end' }} $id="cv">
        <Lbl theme={theme} c={c} label="Segment" width={desk ? 104 : 88} $id="cw"><SelectTrigger theme={theme} value="options" $id="cx" /></Lbl>
        <Lbl theme={theme} c={c} label="Expiry" width={desk ? 140 : 120} $id="cy"><SelectTrigger theme={theme} value="Current Month" $id="cz" />{desk && expLine}</Lbl>
        <Lbl theme={theme} c={c} label="Lots" width={desk ? 60 : 64} $id="cA"><Input theme={theme} kind="number" value={leg.lots} mono stepper $id="cB" /></Lbl>
        <Lbl theme={theme} c={c} label="Position" width={desk ? 64 : 72} $id="cC"><Segmented theme={theme} options={['B', 'S']} selected={leg.pos === 'B' ? 0 : 1} mono tone="sides" $id="cD" /></Lbl>
        <Lbl theme={theme} c={c} label="Option Type" width={desk ? 76 : 72} $id="cE"><Segmented theme={theme} options={['CE', 'PE']} selected={leg.type === 'PE' ? 1 : 0} mono $id="cF" /></Lbl>
        <Lbl theme={theme} c={c} label="Strike mode" width={desk ? 184 : 160} $id="cG"><Segmented theme={theme} options={['ATM-relative', 'Direct strike']} selected={0} mono={false} stretch $id="cH" /></Lbl>
        <Lbl theme={theme} c={c} label="Strike offset" width={desk ? 88 : 112} $id="cI"><SelectTrigger theme={theme} value={leg.off} mono $id="cJ" /></Lbl>
      </div>
      <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end' }} $id="cK">
        <Lbl theme={theme} c={c} label="Risk measured in" width={160} $id="cL"><Segmented theme={theme} options={['Points', '% of entry']} selected={pct ? 1 : 0} mono={false} stretch $id="cM" /></Lbl>
        <Lbl theme={theme} c={c} label={pct ? 'Stop Loss (%)' : 'Stop Loss (pts)'} width={desk ? 104 : 96} $id="cN"><Input theme={theme} kind="number" value={leg.sl} mono suffix={pct ? '%' : 'pts'} $id="cO" /></Lbl>
        <Lbl theme={theme} c={c} label={pct ? 'Target (%)' : 'Target (pts)'} width={96} $id="cP"><Input theme={theme} kind="number" value={leg.tg} mono suffix={pct ? '%' : 'pts'} $id="cQ" /></Lbl>
        <Lbl theme={theme} c={c} label="Trail SL: X (pts)" width={desk ? 112 : 96} $id="cR"><Input theme={theme} kind="number" value={leg.tx} mono suffix="pts" $id="cS" /></Lbl>
        <Lbl theme={theme} c={c} label="Trail SL: Y (step)" width={desk ? 112 : 96} $id="cT"><Input theme={theme} kind="number" value={leg.ty} mono $id="cU" /></Lbl>
      </div>
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2 }} $id="cV">{leg.help}</div>
    </div>
  );
}

// Kind and universe tile: label, hint, optional radio.
function Tile({ theme, c, label, hint, on = false, disabled = false, radio = false, note = '' }) {
  return (
    <div layer-name={on ? 'Tile, selected' : 'Tile'} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, boxSizing: 'border-box', flex: 1, minWidth: 0, padding: 12, background: on ? c.pressed : c.surface, border: '1px solid ' + (on ? c.accent : c.line), opacity: disabled ? 0.5 : 1 }} $id="cW">
      {radio && <Radio theme={theme} checked={on} $id="cX" />}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 }} $id="cY">
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text }} $id="cZ">{label}</div>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2 }} $id="da">{hint}</div>
        {note && <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text3 }} $id="db">{note}</div>}
      </div>
    </div>
  );
}

export default function PageStrategyWizard({
  theme = 'dark',
  device = 'desktop',
  kind = 'batch',
  editing = false,
  state = 'default',
  fold = 900,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  device?: 'desktop' | 'tablet' | 'phone';
  /** batch: every leg enters on start. signal: each leg follows TradingView alerts. */
  kind?: 'batch' | 'signal';
  /** Edit: kind is locked, title is Edit "{name}", footer says Save changes. */
  editing?: boolean;
  /** default | strike (strike picker dialog) | token (webhook token dialog, new only) | validation (error toast) | partlot (signal) | expiryerror (batch) | nomatch (batch, underlying search) | editloading | editfailed | editrunning (Edit route states) */
  state?: 'default' | 'strike' | 'token' | 'validation' | 'partlot' | 'expiryerror' | 'nomatch' | 'editloading' | 'editfailed' | 'editrunning';
  fold?: number | null;
}) {
  const c = T[theme];
  const hair = '1px ' + c.rule + ' ' + c.line;
  const sig = kind === 'signal';
  const legs = sig ? [] : [
    { n: 1, pos: 'S', type: 'CE', off: 'OTM6', lots: '1', sl: '40', tg: '50', tx: '10', ty: '5', help: LEG_HELP },
    { n: 2, pos: 'B', type: 'CE', off: 'OTM10', lots: '1', sl: '0', tg: '0', tx: '0', ty: '0', help: LEG_HELP },
    { n: 3, pos: 'S', type: 'PE', off: 'OTM6', lots: '1', sl: '40', tg: '50', tx: '10', ty: '5', help: LEG_HELP },
    { n: 4, pos: 'B', type: 'PE', off: 'OTM10', lots: '1', sl: '0', tg: '0', tx: '0', ty: '0', help: LEG_HELP },
  ];
  const title = editing ? 'Edit "NIFTY iron condor"' : 'New strategy';
  const descr = editing ? 'Edits are committed immediately. The webhook token is preserved. Rotate it from the Webhook tab if needed.' : 'Configure legs and risk. Sandbox-only until you explicitly enable live mode on the detail page.';
  const body = (t) => <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2 }} $id="dc">{t}</div>;
  const isDesk = device === 'desktop';
  const stocks = sig || (isDesk && state === 'nomatch');
  const sigFut = isDesk && sig && state === 'partlot';
  const expKind = isDesk && state === 'expiryerror' ? 'error' : isDesk && state === 'nomatch' ? 'unlisted' : 'date';

  const kindPanel = (
    <SectionPanel theme={theme} title="Strategy kind" padding={16} $id="dd">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }} $id="de">
        {body(editing ? 'Kind is locked after the strategy is created.' : 'Pick how the strategy is driven. This cannot be changed later.')}
        <Tile theme={theme} c={c} radio label="Multi-leg (batch)" hint="All legs entered together on start; exited together on stop. Best for option spreads." on={!sig} disabled={editing && sig} $id="df" />
        <Tile theme={theme} c={c} radio label="Signal-driven (TradingView)" hint="Each leg reacts to long_entry / long_exit / short_entry / short_exit signals." on={sig} disabled={editing && !sig} $id="dg" />
      </div>
    </SectionPanel>
  );

  const universePanel = (
    <div layer-name="Universe" style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: 16, background: c.surface, borderBottom: hair }} $id="dh">
      <div style={{ ...MICRO, color: c.text3 }} $id="di">Universe</div>
      <div style={{ display: 'flex', gap: 8 }} $id="dj">
        <Tile theme={theme} c={c} label="Weekly & Monthly Expiries" hint="NIFTY, SENSEX" on={!stocks} disabled={sig} note={sig ? 'not available in signal mode' : ''} $id="dk" />
        <Tile theme={theme} c={c} label="Monthly Only Expiry" hint="MIDCPNIFTY, BANKNIFTY, FINNIFTY, BANKEX" disabled={sig} note={sig ? 'not available in signal mode' : ''} $id="dl" />
      </div>
      <div style={{ display: 'flex', gap: 8 }} $id="dm">
        <Tile theme={theme} c={c} label="Stocks: Cash / F&O" hint="Any NSE or BSE stock" on={stocks} $id="dn" />
        <Tile theme={theme} c={c} label="Commodities (MCX)" hint="CRUDEOIL, NATURALGAS, GOLD, SILVER, …" $id="do" />
      </div>
    </div>
  );

  const direction = sig ? (
    <SectionPanel theme={theme} title="Direction filter" padding={16} $id="dp">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }} $id="dq">
        {body('Restricts which signals the engine accepts. Long-only ignores short_entry / short_exit signals; short-only ignores the long ones. Both accepts all four.')}
        <Segmented theme={theme} options={['Both', 'Long only', 'Short only']} selected={0} mono={false} stretch size={32} $id="dr" />
      </div>
    </SectionPanel>
  ) : null;

  const timing = (
    <SectionPanel theme={theme} title="Index and Timings" padding={16} $id="ds">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} $id="dt">
        {body(sig ? 'Pick the underlying and (for intraday) entry/exit windows.' : 'Pick the underlying and (for intraday) entry/exit windows.')}
        <Lbl theme={theme} c={c} label="Strategy name" width="100%" $id="du"><Input theme={theme} value={sig ? 'RELIANCE trend' : stocks ? 'Stock strangle' : 'NIFTY iron condor'} placeholder="e.g. Iron condor weekly" $id="dv" /></Lbl>
        {sig ? (
          <InlineAlert theme={theme} tone="info" text="Signal mode: each leg picks its own symbol below. The strategy row shows the first leg's symbol as its label." $id="dw" />
        ) : stocks ? (
          <div layer-name="Field Underlying" style={{ position: 'relative', zIndex: 5, display: 'flex', flexDirection: 'column', gap: 4 }} $id="lb">
            <div style={{ ...MICRO, color: c.text3 }} $id="lc">Underlying</div>
            <div style={{ position: 'relative', display: 'flex', flexDirection: 'column' }} $id="ld">
              <Input theme={theme} value="ABCD" mono state="focus" placeholder="Search RELIANCE…" $id="le" />
              <div layer-name="Search results" style={{ position: 'absolute', left: 0, right: 0, top: 36, display: 'flex', justifyContent: 'center', boxSizing: 'border-box', padding: 12, background: c.overlay, border: '1px solid ' + c.line, borderRadius: 6, boxShadow: c.shadow }} $id="lf">
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2, textAlign: 'center' }} $id="lg">No underlying matches “ABCD” on NSE.</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, paddingTop: 2 }} $id="lh">
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2 }} $id="li">Exchange</div>
              <div style={{ display: 'flex', width: 112 }} $id="lj"><SelectTrigger theme={theme} value="NSE" mono $id="lk" /></div>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end' }} $id="dx">
            <Lbl theme={theme} c={c} label="Underlying" width="100%" $id="dy"><SelectTrigger theme={theme} value="NIFTY: Nifty 50" $id="dz" /></Lbl>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text2, whiteSpace: 'nowrap', paddingBottom: 8 }} $id="dA">Exchange: NSE_INDEX</div>
          </div>
        )}
        <Lbl theme={theme} c={c} label="Strategy type" width="100%" $id="dB"><Segmented theme={theme} options={['intraday', 'positional']} selected={0} mono={false} stretch $id="dC" /></Lbl>
        <div style={{ display: 'flex', gap: 12 }} $id="dD">
          <Lbl theme={theme} c={c} label="Entry time (IST)" width="100%" $id="dE"><Input theme={theme} value="09:35" mono $id="dF" /></Lbl>
          <Lbl theme={theme} c={c} label="Exit time (IST)" width="100%" $id="dG"><Input theme={theme} value="15:15" mono $id="dH" /></Lbl>
        </div>
        <InlineAlert theme={theme} tone="info" text="Intraday signals only execute after your entry time and auto-exit at exit time." $id="dI" />
        <Lbl theme={theme} c={c} label="Product" width="100%" $id="dJ"><SelectTrigger theme={theme} value="MIS" $id="dK" /></Lbl>
        {body(sig ? 'Cash equity: CNC takes delivery, MIS is intraday.' : 'Intraday on every leg, squared off the same day.')}
      </div>
    </SectionPanel>
  );

  const signalLeg = (
    <div layer-name="Leg 1" style={{ display: 'flex', flexDirection: 'column', gap: 12, boxSizing: 'border-box', padding: 16 }} $id="dL">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 24 }} $id="dM">
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 600, color: c.text }} $id="dN">Leg 1</div>
        <Button theme={theme} variant="ghost" size={24} label="Remove" $id="dO" />
      </div>
      <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }} $id="dP">
        <Lbl theme={theme} c={c} label="Symbol" width="100%" $id="dQ"><Input theme={theme} value="RELIANCE" mono placeholder={sigFut ? 'e.g. CRUDEOIL' : 'e.g. RELIANCE'} $id="dR" /></Lbl>
        <Lbl theme={theme} c={c} label="Exchange" width="100%" $id="dS"><SelectTrigger theme={theme} value={sigFut ? 'NFO' : 'NSE'} mono $id="dT" /></Lbl>
      </div>
      <div layer-name="Segment, side and quantity" style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }} $id="ll">
        <Lbl theme={theme} c={c} label="Segment" width={sigFut ? 120 : 160} $id="dU"><SelectTrigger theme={theme} value={sigFut ? 'futures' : 'cash'} $id="dV" /></Lbl>
        {sigFut && (
          <Lbl theme={theme} c={c} label="Expiry" width={160} $id="lm">
            <SelectTrigger theme={theme} value="Current Month" $id="ln" />
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text3 }} $id="lo">29-DEC-26</div>
          </Lbl>
        )}
        <Lbl theme={theme} c={c} label="Side" width={sigFut ? 152 : 200} $id="dW"><SelectTrigger theme={theme} value="Both" $id="dX" /></Lbl>
        <div layer-name="Field Quantity" style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1, minWidth: 0 }} $id="lp">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, height: 16 }} $id="lq">
            <div style={{ ...MICRO, color: c.text3 }} $id="lr">{sigFut ? 'Quantity (units)' : 'Quantity (shares)'}</div>
            <div layer-name="Quantity mode" style={{ display: 'flex', height: 16, boxSizing: 'border-box', border: '1px solid ' + c.line, borderRadius: 4, overflow: 'hidden' }} $id="ls">
              <div style={{ display: 'flex', alignItems: 'center', padding: '0 6px', ...MICRO, lineHeight: '14px', color: c.text2, opacity: sigFut ? 1 : 0.4 }} $id="lt">lots</div>
              <div style={{ display: 'flex', alignItems: 'center', padding: '0 6px', ...MICRO, lineHeight: '14px', background: c.ink, color: c.onInk }} $id="lu">{sigFut ? 'units' : 'shares'}</div>
            </div>
          </div>
          <div style={{ display: 'flex', borderRadius: 6, boxShadow: sigFut ? '0 0 0 1px ' + c.warning : 'none' }} $id="lv">
            <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 }} $id="lw"><Input theme={theme} kind="number" value={sigFut ? '300' : '250'} mono $id="dZ" /></div>
          </div>
          {sigFut ? (
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.warning }} $id="lx"><span style={{ fontFamily: 'var(--font-mono)' }} $id="ly">300</span> is not a whole number of lots (lot size 500). The broker refuses a part lot.</div>
          ) : (
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2 }} $id="lz">Shares, sent as-is.</div>
          )}
        </div>
      </div>
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2 }} $id="ea">Which signals this leg accepts, not the side it is held. Both takes all four actions; whichever signal opens the leg decides whether it is long or short.</div>
      <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end' }} $id="eb">
        <Lbl theme={theme} c={c} label="Risk measured in" width={160} $id="ec"><Segmented theme={theme} options={['Points', '% of entry']} selected={0} mono={false} stretch $id="ed" /></Lbl>
        <Lbl theme={theme} c={c} label="Stop Loss (pts)" width={104} $id="ee"><Input theme={theme} kind="number" value="12" mono suffix="pts" $id="ef" /></Lbl>
        <Lbl theme={theme} c={c} label="Target (pts)" width={96} $id="eg"><Input theme={theme} kind="number" value="30" mono suffix="pts" $id="eh" /></Lbl>
        <Lbl theme={theme} c={c} label="Trail SL: X (pts)" width={112} $id="ei"><Input theme={theme} kind="number" value="8" mono suffix="pts" $id="ej" /></Lbl>
        <Lbl theme={theme} c={c} label="Trail SL: Y (step)" width={112} $id="ek"><Input theme={theme} kind="number" value="4" mono $id="el" /></Lbl>
      </div>
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2 }} $id="em">{LEG_HELP}</div>
    </div>
  );

  const legPanel = (
    <SectionPanel theme={theme} title="Leg Builder" meta="Up to 10 legs. Add as many as you need; remove the rest." actions={<Button theme={theme} variant="outline" size={28} label="+ Add leg" $id="eo" />} divide="none" $id="en">
      <div style={{ display: 'flex', flexDirection: 'column' }} $id="ep">
        {sig ? signalLeg : legs.map((l) => <LegBatch key={l.n} theme={theme} c={c} n={l.n} leg={l} desk exp={expKind} $id="eq" />)}
      </div>
    </SectionPanel>
  );

  const overall = (
    <SectionPanel theme={theme} title="Overall Strategy Settings" meta="Strategy-level risk applied across all legs. Evaluated against total MTM (realized + unrealized)." padding={16} $id="er">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} $id="es">
        <div style={{ display: 'flex', gap: 12 }} $id="et">
          <Lbl theme={theme} c={c} label="Overall SL (₹ MTM)" width="100%" $id="eu"><Input theme={theme} kind="number" value="3000" mono prefix="₹" $id="ev" /></Lbl>
          <Lbl theme={theme} c={c} label="Overall Target (₹ MTM)" width="100%" $id="ew"><Input theme={theme} kind="number" value="2500" mono prefix="₹" $id="ex" /></Lbl>
          <Lbl theme={theme} c={c} label="Daily loss limit (₹)" width="100%" $id="ey"><Input theme={theme} kind="number" value="5000" mono prefix="₹" $id="ez" /></Lbl>
        </div>
        <Checkbox theme={theme} checked label="Enable Lock-Profit" $id="eA" />
        <div layer-name="Lock-profit box" style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: 12, background: c.pressed, border: '1px solid ' + c.line }} $id="eB">
          <Segmented theme={theme} options={['Lock (static floor)', 'Lock + Trail (rising floor)']} selected={1} mono={false} stretch $id="eC" />
          <div style={{ display: 'flex', gap: 12 }} $id="eD">
            <Lbl theme={theme} c={c} label="If profit reaches (₹)" width="100%" $id="eE"><Input theme={theme} kind="number" value="1500" mono prefix="₹" $id="eF" /></Lbl>
            <Lbl theme={theme} c={c} label="Lock floor (₹)" width="100%" $id="eG"><Input theme={theme} kind="number" value="750" mono prefix="₹" $id="eH" /></Lbl>
            <Lbl theme={theme} c={c} label="Trail step (₹)" width="100%" $id="eI"><Input theme={theme} kind="number" value="250" mono prefix="₹" $id="eJ" /></Lbl>
          </div>
        </div>
        <Checkbox theme={theme} checked={false} label="Trail SL to entry price" $id="eK" />
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2 }} $id="eL">When ANY leg's SL fires, every other open leg's SL moves to its entry.</div>
      </div>
    </SectionPanel>
  );

  // Desktop batch: Scheduler sits in the 400 setup column, so its description goes in the body like the other setup panels.
  const schedNarrow = isDesk && !sig;
  const schedText = 'Optional cron-based start. Mon to Fri default. Times are interpreted in IST (Asia/Kolkata).';
  const scheduler = (
    <SectionPanel theme={theme} title="Scheduler" meta={schedNarrow ? undefined : schedText} padding={16} $id="eM">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} $id="eN">
        {schedNarrow && body(schedText)}
        <Checkbox theme={theme} checked label="Enable scheduled start (Mon to Fri)" $id="eO" />
        <div style={{ display: 'flex', gap: 12 }} $id="eP">
          <Lbl theme={theme} c={c} label="Start time (IST)" width="100%" $id="eQ"><Input theme={theme} value="09:35" mono $id="eR" /></Lbl>
          <Lbl theme={theme} c={c} label="Auto-stop time (IST)" width="100%" $id="eS"><Input theme={theme} value="15:15" mono $id="eT" /></Lbl>
        </div>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2 }} $id="eU">Required: a scheduled start with nothing to stop it runs until the session ends.</div>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2 }} $id="eV">The webhook token is generated automatically on save and shown to you once. Copy it into TradingView.</div>
      </div>
    </SectionPanel>
  );

  const footer = (
    <div layer-name="Sticky footer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 8, boxSizing: 'border-box', height: 56, padding: '0 16px', background: c.surface, borderTop: hair, flexShrink: 0 }} $id="eW">
      <Button theme={theme} variant="outline" size={36} label="Cancel" $id="eX" />
      <Button theme={theme} variant="primary" size={36} label={editing ? 'Save changes' : 'Save and Continue'} $id="eY" />
    </div>
  );

  // Desktop overlays get the frame size outright: an absolute box pinned top and bottom does not stretch inside the flex-start root.
  const deskH = sig ? 1480 : 1624;
  const strikeRows = [25900, 25950, 26000, 26050, 26100, 26150, 26200, 26250, 26300, 26350];
  const strike = state === 'strike' ? (
    <div layer-name="Scrim" style={{ position: 'absolute', left: 0, top: 0, width: 1440, height: deskH, zIndex: 8, background: c.scrim, display: 'flex', flexDirection: 'column' }} $id="eZ">
      <div layer-name="Viewport" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 900, flexShrink: 0 }}>
      <Dialog theme={theme} title="Pick strike: NIFTY monthly CE" width={448} $id="fa">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} $id="fb">
          {body('121 strikes available · resolved expiry: 29-DEC-26 on NFO')}
          <Input theme={theme} kind="search" placeholder="Filter (e.g. 24000)…" $id="fc" />
          <div style={{ display: 'flex', flexDirection: 'column', maxHeight: 288, overflow: 'hidden' }} $id="fd">
            {strikeRows.map((s) => (
              <div key={s} layer-name={s === 26300 ? 'Strike, selected' : 'Strike'} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 32, padding: '0 8px', background: s === 26300 ? c.pressed : 'transparent', borderLeft: s === 26300 ? '2px solid ' + c.accent : '2px solid transparent', fontFamily: 'var(--font-mono)', fontSize: 14, lineHeight: '20px', color: c.text }} $id="fe">
                <div $id="ff">{String(s)}</div>
                {s === 26300 && <Tag theme={theme} label="selected" tone="accent" variant="soft" mono={false} $id="fg" />}
              </div>
            ))}
          </div>
        </div>
      </Dialog>
      </div>
    </div>
  ) : null;

  const token = state === 'token' ? (
    <div layer-name="Scrim" style={{ position: 'absolute', left: 0, top: 0, width: 1440, height: deskH, zIndex: 8, background: c.scrim, display: 'flex', flexDirection: 'column' }} $id="fh">
      <div layer-name="Viewport" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 900, flexShrink: 0 }}>
      <Dialog theme={theme} title="Strategy created: copy your webhook token" width={672} footer={<Button theme={theme} variant="primary" size={32} label="I've copied it, continue" $id="fj" />} $id="fi">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }} $id="fk">
          {body('This token is stored as a hash and cannot be shown again. If you lose it, rotate the token from the Webhook tab.')}
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }} $id="fl">
            <div style={{ flex: 1, minWidth: 0 }} $id="fm"><Input theme={theme} value="https://algo.example.com/strategy/webhook/oaws_sample-token-for-design-only-00000000000000" mono $id="fn" /></div>
            <Button theme={theme} variant="secondary" size={32} label="Copy" $id="fo" />
          </div>
          <div style={{ ...MICRO, color: c.text3 }} $id="fp">TradingView alert message body</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text, background: c.pressed, padding: 12 }} $id="fq">{'{"action":"start","mode":"sandbox"}'}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }} $id="fr">
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2 }} $id="fs">Token:</div>
            <Tag theme={theme} label="oaws_sample-token-for-design-only-00000000000000" tone="neutral" variant="outline" $id="ft" />
          </div>
        </div>
      </Dialog>
      </div>
    </div>
  ) : null;

  // Desktop overlays sit over the whole frame and are placed in the first 1440 x 900 viewport: dialogs centred, the toast at the app's top-right toaster position under the top bar.
  const toast = state === 'validation' ? (
    <div layer-name="Toast position" style={{ position: 'absolute', zIndex: 8, top: theme === 'analyzer' ? 68 : 64, right: 64 }} $id="fu"><Toast theme={theme} kind="error" title="Leg 3: pick a strike, or switch the leg to ATM-relative" $id="fv" /></div>
  ) : null;

  const editState = isDesk && ['editloading', 'editfailed', 'editrunning'].includes(state);
  const editBody = state === 'editloading' ? (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 48 }} $id="lA">
      <Spinner size={16} color={c.text2} $id="lB" />
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text2 }} $id="lC">Loading strategy…</div>
    </div>
  ) : state === 'editfailed' ? (
    <div style={{ display: 'flex', padding: 48 }} $id="lD">
      <ErrorState theme={theme} message="Failed to load strategy." detail="" action="Back to list" $id="lE" />
    </div>
  ) : (
    // Edge to edge: the refusal is a band on the body hairline, not a floating card.
    <div style={{ display: 'flex', padding: 0 }} $id="lF">
      <div layer-name="Refusal" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, flex: 1, boxSizing: 'border-box', padding: '48px 16px', background: c.surface, borderBottom: hair }} $id="lG">
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text }} $id="lH">This strategy is currently <span style={{ fontFamily: 'var(--font-mono)' }} $id="lI">running</span>. Stop it before editing.</div>
        <Button theme={theme} variant="outline" size={32} label="Back to detail" $id="lJ" />
      </div>
    </div>
  );
  const page = editState ? (
    <div layer-name="Page body" style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, position: 'relative' }} $id="lK">{editBody}</div>
  ) : (
    <div layer-name="Page body" style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, position: 'relative' }} $id="fw">
      <PageHeader theme={theme} title={title} sub={descr} $id="fx" />
      <div style={{ display: 'flex', alignItems: 'stretch', flex: 1, minHeight: 0 }} $id="fy">
        <div layer-name="Setup column" style={{ display: 'flex', flexDirection: 'column', width: 400, flexShrink: 0, borderRight: hair, background: c.surface }} $id="fz">
          {kindPanel}
          {universePanel}
          {direction}
          {timing}
          {sig ? null : scheduler}
        </div>
        <div layer-name="Legs and risk column" style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 }} $id="fA">
          {legPanel}
          {overall}
          {sig ? scheduler : null}
        </div>
      </div>
      {footer}
    </div>
  );

  // ---- Tablet (1024) and phone (390): drawn by StrategyWizardSmall (CaDS), which takes the page's
  // natural height (the board grows past the fold) and places the scrim, sheet and toast at the frame root.
  const W = isDesk ? 1440 : device === 'phone' ? 390 : 1024;
  // Desktop: four batch legs with their full helper paragraphs need 1624; the signal setup column needs 1480.
  const H = editState ? 900 : deskH;
  const foldAt = fold;
  // Desktop pages one viewport tall (the Edit route states) put the fold label in a 20px note band under the page.
  const below = isDesk && fold !== null && foldAt >= H;
  // The refusal knows which strategy it refuses (the query already returned it), so the top bar names it.
  const barTitle = editState ? (state === 'editrunning' ? 'Edit' : 'Edit strategy') : editing ? 'Edit' : 'New strategy';
  const barCrumb = editing && !editState ? 'Strategies / NIFTY iron condor' : state === 'editrunning' && editState ? 'Strategies / RELIANCE trend' : 'Strategies';
  return (
    <div layer-name={isDesk ? 'Strategy wizard page' : 'Strategy wizard page, ' + device} style={{ position: 'relative', display: 'flex', alignItems: 'flex-start', width: W, height: isDesk ? (below ? H + 20 : H) : undefined, flexShrink: 0, background: c.canvas }} $id="fB">
      {isDesk ? <AppShell theme={theme} device={device} current="strategy" title={barTitle} breadcrumb={barCrumb} width={W} height={H} $id="fC">{page}</AppShell> : <StrategyWizardSmall theme={theme} device={device} kind={kind} editing={editing} state={state} fold={fold !== null} />}
      {isDesk && strike}
      {isDesk && token}
      {isDesk && toast}
      {isDesk && fold !== null && (
        <div layer-name="Fold line" style={{ position: 'absolute', zIndex: 10, left: 0, right: 0, top: below ? foldAt - 1 : foldAt - 17, height: below ? 21 : 17, boxSizing: 'border-box', borderTop: below ? '1px dashed ' + c.text3 : undefined, borderBottom: below ? undefined : '1px dashed ' + c.text3, pointerEvents: 'none', display: 'flex', justifyContent: 'flex-start', alignItems: 'center' }} $id="fD">
          <div layer-name="Fold label" style={below ? { padding: '0 8px', fontFamily: 'var(--font-mono)', fontSize: 11, lineHeight: '12px', color: c.text3, opacity: 0.6, whiteSpace: 'nowrap' } : { position: 'absolute', left: 0, top: 16, boxSizing: 'border-box', height: 12, padding: '0 6px', fontFamily: 'var(--font-mono)', fontSize: 11, lineHeight: '12px', color: c.text3, opacity: 0.6, whiteSpace: 'nowrap', transform: 'rotate(-90deg)', transformOrigin: '0 0' }} $id="fE">{below ? 'Fold ' + foldAt : 'Fold ' + foldAt + ' · footer is sticky'}</div>
        </div>
      )}
    </div>
  );
}
