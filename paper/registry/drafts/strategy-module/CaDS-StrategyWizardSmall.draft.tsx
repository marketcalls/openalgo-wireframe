import StratFrame from 'paper:components/CaDO';
import StratPanel from 'paper:components/CaDP';
import Button from 'paper:components/CaS';
import Tag from 'paper:components/CaT';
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

const T = {
  dark: { surface: 'var(--color-dark-surface)', raised: 'var(--color-dark-raised)', pressed: 'var(--color-dark-pressed)', overlay: 'var(--color-dark-overlay)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', accent: 'var(--color-dark-accent)', loss: 'var(--color-dark-loss)', warning: 'var(--color-dark-warning)', shadow: '0 16px 40px rgba(0, 0, 0, 0.6)', rule: 'solid' },
  light: { surface: 'var(--color-light-surface)', raised: 'var(--color-light-raised)', pressed: 'var(--color-light-pressed)', overlay: 'var(--color-light-overlay)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', accent: 'var(--color-light-accent)', loss: 'var(--color-light-loss)', warning: 'var(--color-light-warning)', shadow: '0 16px 40px rgba(15, 15, 15, 0.14)', rule: 'solid' },
  analyzer: { surface: 'var(--color-analyzer-surface)', raised: 'var(--color-analyzer-raised)', pressed: 'var(--color-analyzer-pressed)', overlay: 'var(--color-analyzer-overlay)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', accent: 'var(--color-analyzer-accent)', loss: 'var(--color-analyzer-loss)', warning: 'var(--color-analyzer-warning)', shadow: '0 16px 40px rgba(0, 10, 16, 0.6)', rule: 'dashed' },
};
const MICRO = { fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', fontStretch: '90%', whiteSpace: 'nowrap' };
// The leg helpers as Wizard.tsx prints them: the risk-unit sentence, then the Trail X and Trail Y helpers, always visible.
const LEG_HELP = 'Stop, target and trail are absolute point distances. Advance the stop by Y points for every X points the leg moves in your favour. Both halves are required together. Leave both at 0 for a leg with no trailing stop.';
const LEGS = [
  { n: 1, pos: 'S', type: 'CE', off: 'OTM6', lots: '1', sl: '40', tg: '50', tx: '10', ty: '5', help: LEG_HELP },
  { n: 2, pos: 'B', type: 'CE', off: 'OTM10', lots: '1', sl: '0', tg: '0', tx: '0', ty: '0', help: LEG_HELP },
  { n: 3, pos: 'S', type: 'PE', off: 'OTM6', lots: '1', sl: '40', tg: '50', tx: '10', ty: '5', help: LEG_HELP },
  { n: 4, pos: 'B', type: 'PE', off: 'OTM10', lots: '1', sl: '0', tg: '0', tx: '0', ty: '0', help: LEG_HELP },
];
const STRIKES = [25900, 25950, 26000, 26050, 26100, 26150, 26200, 26250, 26300, 26350];
const TOKEN = 'oaws_sample-token-for-design-only-00000000000000';

// New strategy and Edit on tablet (1024, one column, controls 36) and phone (390, controls 44).
// Same panels, fields and states as the desktop wizard; the page is drawn whole and the
// Cancel / Save footer closes the page, as on desktop. Helper-made siblings carry keys so
// each keeps its own layers.
export default function StrategyWizardSmall({
  theme = 'dark',
  device = 'tablet',
  kind = 'batch',
  editing = false,
  state = 'default',
  fold = true,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  device?: 'tablet' | 'phone';
  kind?: 'batch' | 'signal';
  editing?: boolean;
  state?: 'default' | 'strike' | 'token' | 'validation' | 'partlot' | 'expiryerror' | 'nomatch' | 'editloading' | 'editfailed' | 'editrunning';
  fold?: boolean;
}) {
  const c = T[theme];
  const hair = '1px ' + c.rule + ' ' + c.line;
  const phone = device === 'phone';
  const z = phone ? 44 : 36;
  const sig = kind === 'signal';
  const stocks = sig || state === 'nomatch';
  const sigFut = sig && state === 'partlot';
  const expKind = state === 'expiryerror' ? 'error' : state === 'nomatch' ? 'unlisted' : 'date';
  const editState = ['editloading', 'editfailed', 'editrunning'].includes(state);
  const title = editing ? 'Edit "NIFTY iron condor"' : 'New strategy';
  const descr = editing ? 'Edits are committed immediately. The webhook token is preserved. Rotate it from the Webhook tab if needed.' : 'Configure legs and risk. Sandbox-only until you explicitly enable live mode on the detail page.';
  const t12 = (s, color) => <div key={s} style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: color || c.text2 }}>{s}</div>;
  const F = (label, w, child, extra) => (
    <div key={label} layer-name={'Field ' + label} style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0, width: w === 'fill' ? undefined : w, flex: w === 'fill' ? 1 : 'none' }}>
      <div style={{ ...MICRO, color: c.text3 }}>{label}</div>
      {child}
      {extra}
    </div>
  );
  const pair = (k, a, b) => <div key={k} layer-name="Field pair" style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>{a}{b}</div>;
  const check = (on, label) => <div key={label} layer-name="Check row" style={{ display: 'flex', alignItems: 'center', minHeight: z }}><Checkbox theme={theme} checked={on} label={label} /></div>;
  const tile = (label, hint, on, disabled, radio, note) => (
    <div key={label} layer-name={on ? 'Tile, selected' : 'Tile'} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, boxSizing: 'border-box', flex: 1, minWidth: 0, minHeight: phone ? 44 : 36, padding: 12, background: on ? c.pressed : c.surface, border: '1px solid ' + (on ? c.accent : c.line), opacity: disabled ? 0.5 : 1 }}>
      {radio && <Radio theme={theme} checked={on} />}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 }}>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text }}>{label}</div>
        {t12(hint)}
        {note && t12(note, c.text3)}
      </div>
    </div>
  );

  // Phone lock mode: the two source options as stacked 44 rows, so neither label is cut at 390.
  const lockOpt = (label, on) => (
    <div key={label} layer-name={on ? 'Lock mode, selected' : 'Lock mode'} style={{ display: 'flex', alignItems: 'center', gap: 12, boxSizing: 'border-box', minHeight: 44, padding: '0 12px', background: on ? c.surface : 'transparent', border: '1px solid ' + (on ? c.accent : c.line), borderRadius: 6 }}>
      <Radio theme={theme} checked={on} />
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: c.text }}>{label}</div>
    </div>
  );

  // ---- Setup panels ----
  const kindPanel = (
    <StratPanel theme={theme} device={device} title="Strategy kind" padding={12} divide={phone ? 'bottom' : 'both'}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {t12(editing ? 'Kind is locked after the strategy is created.' : 'Pick how the strategy is driven. This cannot be changed later.')}
        {tile('Multi-leg (batch)', 'All legs entered together on start; exited together on stop. Best for option spreads.', !sig, editing && sig, true, '')}
        {tile('Signal-driven (TradingView)', 'Each leg reacts to long_entry / long_exit / short_entry / short_exit signals.', sig, editing && !sig, true, '')}
      </div>
    </StratPanel>
  );
  const na = sig ? 'not available in signal mode' : '';
  const universePanel = (
    <StratPanel theme={theme} device={device} title="Universe" padding={12}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div key="u1" style={{ display: 'flex', gap: 8 }}>
          {tile('Weekly & Monthly Expiries', 'NIFTY, SENSEX', !stocks, sig, false, na)}
          {tile('Monthly Only Expiry', 'MIDCPNIFTY, BANKNIFTY, FINNIFTY, BANKEX', false, sig, false, na)}
        </div>
        <div key="u2" style={{ display: 'flex', gap: 8 }}>
          {tile('Stocks: Cash / F&O', 'Any NSE or BSE stock', stocks, false, false, '')}
          {tile('Commodities (MCX)', 'CRUDEOIL, NATURALGAS, GOLD, SILVER, …', false, false, false, '')}
        </div>
      </div>
    </StratPanel>
  );
  const direction = sig ? (
    <StratPanel theme={theme} device={device} title="Direction filter" padding={12}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {t12('Restricts which signals the engine accepts. Long-only ignores short_entry / short_exit signals; short-only ignores the long ones. Both accepts all four.')}
        <Segmented theme={theme} options={['Both', 'Long only', 'Short only']} selected={0} mono={false} stretch size={z} />
      </div>
    </StratPanel>
  ) : null;

  const underlying = stocks && !sig ? (
    <div key="Underlying" layer-name="Field Underlying" style={{ position: 'relative', zIndex: 5, display: 'flex', flexDirection: 'column', gap: 4, flex: 1, minWidth: 0 }}>
      <div style={{ ...MICRO, color: c.text3 }}>Underlying</div>
      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column' }}>
        <Input theme={theme} size={z} value="ABCD" mono state="focus" placeholder="Search RELIANCE…" />
        <div layer-name="Search results" style={{ position: 'absolute', left: 0, right: 0, top: z + 4, display: 'flex', justifyContent: 'center', boxSizing: 'border-box', padding: 12, background: c.overlay, border: '1px solid ' + c.line, borderRadius: 6, boxShadow: c.shadow }}>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.text2, textAlign: 'center' }}>No underlying matches “ABCD” on NSE.</div>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, paddingTop: 2 }}>
        {t12('Exchange')}
        <div style={{ display: 'flex', width: 112 }}><SelectTrigger theme={theme} size={z} value="NSE" mono /></div>
      </div>
    </div>
  ) : (
    F('Underlying', 'fill', <SelectTrigger theme={theme} size={z} value="NIFTY: Nifty 50" />, <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text2 }}>Exchange: NSE_INDEX</div>)
  );
  const nameField = F('Strategy name', 'fill', <Input theme={theme} size={z} value={sig ? 'RELIANCE trend' : stocks ? 'Stock strangle' : 'NIFTY iron condor'} placeholder="e.g. Iron condor weekly" />);
  const typeField = F('Strategy type', phone ? 'fill' : 240, <Segmented theme={theme} options={['intraday', 'positional']} selected={0} mono={false} stretch size={z} />);
  const entry = F('Entry time (IST)', phone ? 'fill' : 136, <Input theme={theme} size={z} value="09:35" mono />);
  const exit = F('Exit time (IST)', phone ? 'fill' : 136, <Input theme={theme} size={z} value="15:15" mono />);
  const product = F('Product', 'fill', <SelectTrigger theme={theme} size={z} value="MIS" />);
  const timing = (
    <StratPanel theme={theme} device={device} title="Index and Timings" padding={12}>
      {phone ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {t12('Pick the underlying and (for intraday) entry/exit windows.')}
          {nameField}
          {sig ? <InlineAlert key="sigalert" theme={theme} tone="info" text="Signal mode: each leg picks its own symbol below. The strategy row shows the first leg's symbol as its label." /> : underlying}
          {typeField}
          {pair('times', entry, exit)}
          <InlineAlert key="intraday" theme={theme} tone="info" text="Intraday signals only execute after your entry time and auto-exit at exit time." />
          {product}
          {t12(sig ? 'Cash equity: CNC takes delivery, MIS is intraday.' : 'Intraday on every leg, squared off the same day.')}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {t12('Pick the underlying and (for intraday) entry/exit windows.')}
          {sig ? nameField : pair('name', nameField, underlying)}
          {sig && <InlineAlert key="sigalert" theme={theme} tone="info" text="Signal mode: each leg picks its own symbol below. The strategy row shows the first leg's symbol as its label." />}
          <div key="typerow" style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>{typeField}{entry}{exit}{product}</div>
          <InlineAlert key="intraday" theme={theme} tone="info" text="Intraday signals only execute after your entry time and auto-exit at exit time." />
          {t12(sig ? 'Cash equity: CNC takes delivery, MIS is intraday.' : 'Intraday on every leg, squared off the same day.')}
        </div>
      )}
    </StratPanel>
  );

  // ---- Legs ----
  const legHead = (n) => (
    <div key="head" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: z }}>
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: 600, color: c.text }}>{'Leg ' + n}</div>
      <Button theme={theme} variant="ghost" size={z} label="Remove" />
    </div>
  );
  const expLine = expKind === 'error' ? t12('could not resolve', c.loss) : expKind === 'unlisted' ? t12('not listed', c.warning) : <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text3 }}>29-DEC-26</div>;
  const riskFields = (sl, tg, tx, ty) => [
    F('Risk measured in', phone ? 'fill' : 176, <Segmented theme={theme} options={['Points', '% of entry']} selected={0} mono={false} stretch size={z} />),
    F('Stop Loss (pts)', phone ? 'fill' : 120, <Input theme={theme} size={z} kind="number" value={sl} mono suffix="pts" />),
    F('Target (pts)', phone ? 'fill' : 112, <Input theme={theme} size={z} kind="number" value={tg} mono suffix="pts" />),
    F('Trail SL: X (pts)', phone ? 'fill' : 136, <Input theme={theme} size={z} kind="number" value={tx} mono suffix="pts" />),
    F('Trail SL: Y (step)', phone ? 'fill' : 136, <Input theme={theme} size={z} kind="number" value={ty} mono />),
  ];
  const riskBlock = (r) => phone ? (
    <div key="risk" layer-name="Risk" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {r[0]}
      {pair('slt', r[1], r[2])}
      {pair('trail', r[3], r[4])}
    </div>
  ) : <div key="risk" layer-name="Risk" style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>{r[0]}{r[1]}{r[2]}{r[3]}{r[4]}</div>;
  const legBatch = (l) => {
    const seg = F('Segment', phone ? 'fill' : 104, <SelectTrigger theme={theme} size={z} value="options" />);
    const exp = F('Expiry', phone ? 'fill' : 152, <SelectTrigger theme={theme} size={z} value="Current Month" />, expLine);
    const lots = F('Lots', phone ? 'fill' : 80, <Input theme={theme} size={z} kind="number" value={l.lots} mono stepper />);
    const pos = F('Position', phone ? 'fill' : 80, <Segmented theme={theme} options={['B', 'S']} selected={l.pos === 'B' ? 0 : 1} mono stretch size={z} tone="sides" />);
    const opt = F('Option Type', phone ? 'fill' : 88, <Segmented theme={theme} options={['CE', 'PE']} selected={l.type === 'PE' ? 1 : 0} mono stretch size={z} />);
    const mode = F('Strike mode', phone ? 'fill' : 208, <Segmented theme={theme} options={['ATM-relative', 'Direct strike']} selected={0} mono={false} stretch size={z} />);
    const off = F('Strike offset', phone ? 'fill' : 112, <SelectTrigger theme={theme} size={z} value={l.off} mono />);
    return (
      <div key={l.n} layer-name={'Leg ' + l.n} style={{ display: 'flex', flexDirection: 'column', gap: 12, boxSizing: 'border-box', padding: 12, borderBottom: '1px solid ' + c.line }}>
        {legHead(l.n)}
        {phone ? (
          <div key="pick" layer-name="Contract" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {pair('segexp', seg, exp)}
            {pair('lotspos', lots, pos)}
            {pair('optoff', opt, off)}
            {mode}
          </div>
        ) : <div key="pick" layer-name="Contract" style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>{seg}{exp}{lots}{pos}{opt}{mode}{off}</div>}
        {riskBlock(riskFields(l.sl, l.tg, l.tx, l.ty))}
        {t12(l.help)}
      </div>
    );
  };
  const qty = (
    <div key="Quantity" layer-name="Field Quantity" style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1, minWidth: 0 }}>
      <div style={{ ...MICRO, color: c.text3 }}>{sigFut ? 'Quantity (units)' : 'Quantity (shares)'}</div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <div style={{ display: 'flex', flex: 1, minWidth: 0, borderRadius: 6, boxShadow: sigFut ? '0 0 0 1px ' + c.warning : 'none' }}>
          <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 }}><Input theme={theme} size={z} kind="number" value={sigFut ? '300' : '250'} mono /></div>
        </div>
        <div layer-name="Quantity mode" style={{ display: 'flex', width: phone ? 136 : 128, flexShrink: 0 }}><Segmented theme={theme} options={['lots', sigFut ? 'units' : 'shares']} selected={1} mono={false} stretch size={z} state={sigFut ? 'default' : 'disabled'} /></div>
      </div>
      {sigFut ? (
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', color: c.warning }}><span style={{ fontFamily: 'var(--font-mono)' }}>300</span> is not a whole number of lots (lot size 500). The broker refuses a part lot.</div>
      ) : t12('Shares, sent as-is.')}
    </div>
  );
  const sSym = F('Symbol', phone ? 'fill' : sigFut ? 160 : 200, <Input theme={theme} size={z} value="RELIANCE" mono placeholder={sigFut ? 'e.g. CRUDEOIL' : 'e.g. RELIANCE'} />);
  const sExch = F('Exchange', phone ? 'fill' : 104, <SelectTrigger theme={theme} size={z} value={sigFut ? 'NFO' : 'NSE'} mono />);
  const sSeg = F('Segment', phone ? 'fill' : 120, <SelectTrigger theme={theme} size={z} value={sigFut ? 'futures' : 'cash'} />);
  const sExp = F('Expiry', phone ? 'fill' : 152, <SelectTrigger theme={theme} size={z} value="Current Month" />, <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text3 }}>29-DEC-26</div>);
  const sSide = F('Side', phone ? 'fill' : 120, <SelectTrigger theme={theme} size={z} value="Both" />);
  const signalLeg = (
    <div layer-name="Leg 1" style={{ display: 'flex', flexDirection: 'column', gap: 12, boxSizing: 'border-box', padding: 12 }}>
      {legHead(1)}
      {phone ? (
        <div key="pick" layer-name="Contract" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {pair('symexch', sSym, sExch)}
          {sigFut ? pair('segexp', sSeg, sExp) : pair('segside', sSeg, sSide)}
          {sigFut && sSide}
          {qty}
        </div>
      ) : <div key="pick" layer-name="Symbol, segment, side and quantity" style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>{sSym}{sExch}{sSeg}{sigFut && sExp}{sSide}{qty}</div>}
      {t12('Which signals this leg accepts, not the side it is held. Both takes all four actions; whichever signal opens the leg decides whether it is long or short.')}
      {riskBlock(riskFields('12', '30', '8', '4'))}
      {t12(LEG_HELP)}
    </div>
  );
  const legPanel = (
    <StratPanel theme={theme} device={device} title="Leg Builder" meta="Up to 10 legs. Add as many as you need; remove the rest." actions={<Button theme={theme} variant="outline" size={z} label="+ Add leg" />}>
      <div style={{ display: 'flex', flexDirection: 'column' }}>{sig ? signalLeg : LEGS.map(legBatch)}</div>
    </StratPanel>
  );

  const money = (label, v) => F(label, 'fill', <Input theme={theme} size={z} kind="number" value={v} mono prefix="₹" />);
  const overall = (
    <StratPanel theme={theme} device={device} title="Overall Strategy Settings" meta="Strategy-level risk applied across all legs. Evaluated against total MTM (realized + unrealized)." padding={12}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {phone ? (
          <div key="limits" layer-name="Limits" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {pair('sltg', money('Overall SL (₹ MTM)', '3000'), money('Overall Target (₹ MTM)', '2500'))}
            {money('Daily loss limit (₹)', '5000')}
          </div>
        ) : <div key="limits" layer-name="Limits" style={{ display: 'flex', gap: 12 }}>{money('Overall SL (₹ MTM)', '3000')}{money('Overall Target (₹ MTM)', '2500')}{money('Daily loss limit (₹)', '5000')}</div>}
        {check(true, 'Enable Lock-Profit')}
        <div key="lockbox" layer-name="Lock-profit box" style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: 12, background: c.pressed, border: '1px solid ' + c.line }}>
          {phone ? (
            <div key="lockmode" layer-name="Lock mode" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {lockOpt('Lock (static floor)', false)}
              {lockOpt('Lock + Trail (rising floor)', true)}
            </div>
          ) : <Segmented theme={theme} options={['Lock (static floor)', 'Lock + Trail (rising floor)']} selected={1} mono={false} stretch size={z} />}
          {phone ? (
            <div key="lockf" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {pair('reach', money('If profit reaches (₹)', '1500'), money('Lock floor (₹)', '750'))}
              {money('Trail step (₹)', '250')}
            </div>
          ) : <div key="lockf" style={{ display: 'flex', gap: 12 }}>{money('If profit reaches (₹)', '1500')}{money('Lock floor (₹)', '750')}{money('Trail step (₹)', '250')}</div>}
        </div>
        {check(false, 'Trail SL to entry price')}
        {t12("When ANY leg's SL fires, every other open leg's SL moves to its entry.")}
      </div>
    </StratPanel>
  );
  const scheduler = (
    <StratPanel theme={theme} device={device} title="Scheduler" meta="Optional cron-based start. Mon to Fri default. Times are interpreted in IST (Asia/Kolkata)." padding={12}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {check(true, 'Enable scheduled start (Mon to Fri)')}
        <div key="times" style={{ display: 'flex', gap: 12 }}>
          {F('Start time (IST)', phone ? 'fill' : 200, <Input theme={theme} size={z} value="09:35" mono />)}
          {F('Auto-stop time (IST)', phone ? 'fill' : 200, <Input theme={theme} size={z} value="15:15" mono />)}
        </div>
        {t12('Required: a scheduled start with nothing to stop it runs until the session ends.')}
        {t12('The webhook token is generated automatically on save and shown to you once. Copy it into TradingView.')}
      </div>
    </StratPanel>
  );
  const save = editing ? 'Save changes' : 'Save and Continue';
  const footer = (
    <div layer-name="Footer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 8, boxSizing: 'border-box', padding: 12, background: c.surface }}>
      <div style={{ display: 'flex', flex: phone ? 1 : 'none' }}><Button theme={theme} variant="outline" size={z} label="Cancel" stretch={phone} /></div>
      <div style={{ display: 'flex', flex: phone ? 1 : 'none' }}><Button theme={theme} variant="primary" size={z} label={save} stretch={phone} /></div>
    </div>
  );

  const band = (
    <div layer-name="Page band" style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: phone ? 12 : '16px 12px', borderBottom: hair }}>
      {(!phone || editing) && <div style={{ fontFamily: 'var(--font-sans)', fontSize: phone ? 18 : 24, lineHeight: phone ? '24px' : '32px', fontWeight: 600, color: c.text }}>{title}</div>}
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text2 }}>{descr}</div>
    </div>
  );

  const editBody = state === 'editloading' ? (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 48 }}>
      <Spinner theme={theme} size={16} color={c.text2} />
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text2 }}>Loading strategy…</div>
    </div>
  ) : state === 'editfailed' ? (
    <div style={{ display: 'flex', padding: phone ? 24 : 48 }}><ErrorState theme={theme} message="Failed to load strategy." detail="" action="Back to list" /></div>
  ) : (
    // Edge to edge: the refusal is a band on the body hairline, not a floating card.
    <div style={{ display: 'flex', padding: 0 }}>
      <div layer-name="Refusal" style={{ display: 'flex', flexDirection: 'column', alignItems: phone ? 'stretch' : 'center', gap: 16, flex: 1, boxSizing: 'border-box', padding: phone ? '32px 12px' : '48px 12px', background: c.surface, borderBottom: hair }}>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', color: c.text, textAlign: 'center' }}>This strategy is currently <span style={{ fontFamily: 'var(--font-mono)' }}>running</span>. Stop it before editing.</div>
        <Button theme={theme} variant="outline" size={z} label="Back to detail" stretch={phone} />
      </div>
    </div>
  );

  const page = editState ? (
    <div layer-name="Edit strategy page" style={{ display: 'flex', flexDirection: 'column' }}>{editBody}</div>
  ) : (
    <div layer-name={editing ? 'Edit strategy page' : 'New strategy page'} style={{ display: 'flex', flexDirection: 'column' }}>
      {band}
      {phone ? (
        <div layer-name="Kind and universe" style={{ display: 'flex', flexDirection: 'column' }}>
          {kindPanel}
          {universePanel}
        </div>
      ) : (
        <div layer-name="Kind and universe" style={{ display: 'flex', alignItems: 'stretch' }}>
          <div style={{ display: 'flex', flex: 1, minWidth: 0 }}>{kindPanel}</div>
          <div style={{ display: 'flex', flex: 1, minWidth: 0 }}>{universePanel}</div>
        </div>
      )}
      {direction}
      {timing}
      {legPanel}
      {overall}
      {scheduler}
      {footer}
    </div>
  );

  // ---- Overlays, placed by the frame over the first screen ----
  const strikeBody = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {t12('121 strikes available · resolved expiry: 29-DEC-26 on NFO')}
      <Input theme={theme} size={z} kind="search" placeholder="Filter (e.g. 24000)…" />
      <div layer-name="Strikes" style={{ display: 'flex', flexDirection: 'column', maxHeight: z * 8, overflow: 'hidden' }}>
        {STRIKES.map((s) => (
          <div key={s} layer-name={s === 26300 ? 'Strike, selected' : 'Strike'} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0, height: z, padding: '0 8px', background: s === 26300 ? c.pressed : 'transparent', borderLeft: s === 26300 ? '2px solid ' + c.accent : '2px solid transparent', fontFamily: 'var(--font-mono)', fontSize: 14, lineHeight: '20px', color: c.text }}>
            <div>{String(s)}</div>
            {s === 26300 && <Tag theme={theme} label="selected" tone="accent" variant="soft" mono={false} />}
          </div>
        ))}
      </div>
    </div>
  );
  const sheet = (
    <div layer-name="Strike sheet" style={{ display: 'flex', flexDirection: 'column', background: c.overlay, borderTop: '1px solid ' + c.line, borderRadius: '12px 12px 0 0', boxShadow: c.shadow, paddingBottom: 34 }}>
      <div style={{ display: 'flex', justifyContent: 'center', padding: '8px 0 4px' }}><div layer-name="Grabber" style={{ width: 36, height: 4, borderRadius: 2, background: c.line }} /></div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, padding: '0 4px 0 16px', minHeight: 44 }}>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: 16, lineHeight: '24px', fontWeight: 600, color: c.text }}>Pick strike: NIFTY monthly CE</div>
        <Button theme={theme} variant="ghost" size={44} label="Close" />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', padding: '4px 16px 12px' }}>{strikeBody}</div>
    </div>
  );
  const tokenUrl = 'https://algo.example.com/strategy/webhook/' + TOKEN;
  const tokenDialog = (
    <Dialog theme={theme} title="Strategy created: copy your webhook token" width={phone ? 358 : 672} footer={<Button theme={theme} variant="primary" size={z} label="I've copied it, continue" stretch={phone} />}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {t12('This token is stored as a hash and cannot be shown again. If you lose it, rotate the token from the Webhook tab.')}
        <div key="url" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}><Input theme={theme} size={z} value={tokenUrl} mono /></div>
          <Button theme={theme} variant="secondary" size={z} label="Copy" />
        </div>
        <div key="msglabel" style={{ ...MICRO, color: c.text3 }}>TradingView alert message body</div>
        <div key="msg" style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text, background: c.pressed, padding: 12 }}>{'{"action":"start","mode":"sandbox"}'}</div>
        {phone ? (
          <div key="tok" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {t12('Token:')}
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: c.text, overflowWrap: 'anywhere', padding: '4px 8px', border: '1px solid ' + c.line, borderRadius: 4 }}>{TOKEN}</div>
          </div>
        ) : (
          <div key="tok" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {t12('Token:')}
            <Tag theme={theme} label={TOKEN} tone="neutral" variant="outline" />
          </div>
        )}
      </div>
    </Dialog>
  );
  const toast = <Toast theme={theme} kind="error" title="Leg 3: pick a strike, or switch the leg to ATM-relative" />;
  const overlay = state === 'strike' ? (phone ? sheet : <Dialog theme={theme} title="Pick strike: NIFTY monthly CE" width={448}>{strikeBody}</Dialog>) : state === 'token' ? tokenDialog : state === 'validation' ? toast : null;
  const mode = state === 'strike' ? (phone ? 'sheet' : 'dialog') : state === 'token' ? 'dialog' : state === 'validation' ? 'toast' : 'none';
  // The running refusal knows which strategy it refuses, so the tablet breadcrumb names it.
  const barTitle = state === 'editrunning' && !phone ? 'Edit' : editState || (editing && phone) ? 'Edit strategy' : editing ? 'Edit' : 'New strategy';
  const crumb = editing && !editState ? 'Strategies / NIFTY iron condor' : state === 'editrunning' ? 'Strategies / RELIANCE trend' : 'Strategies';

  return (
    <StratFrame theme={theme} device={device} title={barTitle} breadcrumb={crumb} fixed={state === 'strike' || state === 'token'} overlayMode={mode} fold={fold} overlay={overlay}>
      {page}
    </StratFrame>
  );
}
