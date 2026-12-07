import { FormEvent, KeyboardEvent, useRef, useState } from 'react';
import { CRM_CONFIG, ApplicationPayload, sendToCrm, tierFor } from '../lib/crm';

type Values = Record<string, string>;
type Errors = Record<string, string>;

const EXPERIENCE = [
  ['new', 'New to both', 1],
  ['under_1y', 'Under a year', 2],
  ['1_3y', '1 to 3 years', 3],
  ['3y_plus', '3+ years', 4],
] as const;
const GOAL = [
  ['exploring', 'Just exploring', 0],
  ['fundamentals', 'Learn the fundamentals', 2],
  ['sharpen', 'Sharpen how I read flow', 3],
  ['mentorship', '1:1 mentorship', 4],
] as const;
const HOURS = [
  ['lt3', 'Under 3', 0],
  ['3_6', '3 to 6', 1],
  ['6_10', '6 to 10', 2],
  ['10p', '10+', 3],
] as const;

type Choice = readonly (readonly [string, string, number])[];
const score = (list: Choice, v: string) => list.find((c) => c[0] === v)?.[2] ?? 0;

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

/** Three-step booking form. Scores each request and sends it to the CRM. */
export function Apply() {
  const [step, setStep] = useState(1);
  const [v, setV] = useState<Values>({});
  const [consent, setConsent] = useState(false);
  const [err, setErr] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<null | { real: boolean; data?: ApplicationPayload }>(null);
  const [copied, setCopied] = useState(false);
  const doneRef = useRef<HTMLDivElement>(null);

  const set = (k: string, val: string) => setV((o) => ({ ...o, [k]: val }));
  const get = (k: string) => (v[k] ?? '').trim();

  function validate(n: number): boolean {
    const e: Errors = {};
    const text = (key: string, label: string, opts: { email?: boolean; tel?: boolean; min?: number } = {}) => {
      const val = get(key);
      if (!val) e[key] = 'Please fill this in.';
      else if (opts.email && !EMAIL.test(val)) e[key] = 'Enter a valid email address.';
      else if (opts.tel && val.replace(/\D/g, '').length < 7) e[key] = 'Enter a valid number with country code.';
      else if (opts.min && val.length < opts.min) e[key] = `Please write at least ${opts.min} characters.`;
      void label;
    };
    if (n === 1) {
      text('name', 'Full name');
      text('email', 'Email', { email: true });
      text('whatsapp', 'WhatsApp', { tel: true });
      text('country', 'Country');
    }
    if (n === 2) {
      if (!v.experience) e.experience = 'Please choose one.';
      if (!v.goal) e.goal = 'Please choose one.';
    }
    if (n === 3) {
      if (!v.hours) e.hours = 'Please choose one.';
      text('challenge', 'Challenge', { min: 20 });
      if (!consent) e.consent = 'Please confirm to continue.';
    }
    setErr(e);
    return Object.keys(e).length === 0;
  }

  const next = () => validate(step) && setStep(step + 1);
  const prev = () => setStep(step - 1);

  const onKeyDown = (ev: KeyboardEvent<HTMLFormElement>) => {
    const t = ev.target as HTMLInputElement;
    if (ev.key === 'Enter' && t.tagName === 'INPUT' && t.type !== 'checkbox' && step < 3) {
      ev.preventDefault();
      next();
    }
  };

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    if (!validate(3)) return;
    if (get('site')) return setDone({ real: true }); // honeypot: pretend success
    const total =
      score(EXPERIENCE, v.experience) +
      score(GOAL, v.goal) +
      score(HOURS, v.hours) +
      (get('challenge').length >= CRM_CONFIG.longText.challenge ? 1 : 0) +
      (get('why').length >= CRM_CONFIG.longText.why ? 1 : 0);
    const data: ApplicationPayload = {
      name: get('name'),
      email: get('email'),
      whatsapp: get('whatsapp'),
      country: get('country'),
      experience: v.experience,
      goal: v.goal,
      markets: get('markets'),
      hours_per_week: v.hours,
      challenge: get('challenge'),
      why_you: get('why'),
      consent: true,
      score: total,
      tier: tierFor(total),
      submitted_at: new Date().toISOString(),
      source: 'dr-ahmad-qteit-landing',
    };
    if (!CRM_CONFIG.endpoint) {
      setDone({ real: false, data });
      requestAnimationFrame(() => doneRef.current?.focus());
      return;
    }
    setSending(true);
    try {
      await sendToCrm(data);
      setDone({ real: true });
      requestAnimationFrame(() => doneRef.current?.focus());
    } catch {
      setSending(false);
      setErr({ consent: 'We could not send your application. Please try again in a moment.' });
    }
  }

  const copyPayload = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(done?.data, null, 2));
      setCopied(true);
    } catch {
      /* clipboard blocked */
    }
  };

  const Field = ({ id, label, hint, type = 'text', auto, name = id, errKey = id }: {
    id: string; label: string; hint?: string; type?: string; auto?: string; name?: string; errKey?: string;
  }) => (
    <div className="f">
      <label htmlFor={id}>{label} {hint && <small>{hint}</small>}</label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={auto}
        value={v[errKey] ?? ''}
        onChange={(e) => set(errKey, e.target.value)}
        aria-invalid={err[errKey] ? true : undefined}
      />
      <p className="err" id={'e-' + id}>{err[errKey] ?? ''}</p>
    </div>
  );

  const Chips = ({ name, labelId, label, list }: { name: string; labelId: string; label: string; list: Choice }) => (
    <div className="f" role="radiogroup" aria-labelledby={labelId}>
      <span className="lab" id={labelId}>{label}</span>
      <div className="chips">
        {list.map(([val, text]) => (
          <label className="chip" key={val}>
            <input type="radio" name={name} value={val} checked={v[name] === val} onChange={() => set(name, val)} />
            <span>{text}</span>
          </label>
        ))}
      </div>
      <p className="err" id={'e-' + name}>{err[name] ?? ''}</p>
    </div>
  );

  return (
    <section className="sec apply sec-pad" id="apply">
      <div className="wrap agrid">
        <div className="side">
          <div className="head" style={{ margin: 0 }}>
            <p className="big rv">Ready to <em>book a session?</em></p>
            <p className="lead rv" style={{ '--d': '.2s' }}>Places are limited. Fill in three short steps and I will get back to you.</p>
          </div>
          <ul className="facts rv">
            <li>Three short steps, about two minutes</li>
            <li>Every request read personally</li>
            <li>You hear back if it is a fit</li>
          </ul>
          <a className="video rv" href="[VIDEO LINK]">
            <svg aria-hidden="true" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="30" fill="none" stroke="#D5B063" strokeWidth="2" />
              <path d="M26 20 L46 32 L26 44 Z" fill="#D5B063" />
            </svg>
            <div><b>Watch my story</b><span>[ Video, about 2 minutes ]</span></div>
          </a>
        </div>

        <div className="form rv" style={{ '--d': '.1s' }}>
          <form id="form" noValidate onSubmit={onSubmit} onKeyDown={onKeyDown}>
            {!done && (
              <div className="pg" aria-hidden="true">
                <span id="pgL">Step {step} of 3</span>
                <div className="t"><i id="pgB" style={{ width: `${(step / 3) * 100}%` }}></i></div>
              </div>
            )}

            <fieldset className={'fs' + (!done && step === 1 ? ' on' : '')}>
              <legend>About you</legend>
              {Field({ id: 'name', label: 'Full name', auto: 'name' })}
              {Field({ id: 'email', label: 'Email', type: 'email', auto: 'email' })}
              {Field({ id: 'wa', name: 'whatsapp', errKey: 'whatsapp', label: 'WhatsApp number', hint: '(with country code)', type: 'tel', auto: 'tel' })}
              {Field({ id: 'country', label: 'Country', auto: 'country-name' })}
              <div className="nav-b"><span></span><button type="button" className="btn btn-gold" onClick={next}>Continue →</button></div>
            </fieldset>

            <fieldset className={'fs' + (!done && step === 2 ? ' on' : '')}>
              <legend>Your experience</legend>
              {Chips({ name: 'experience', labelId: 'l-exp', label: 'How much do you know about order flow and options flow?', list: EXPERIENCE })}
              {Chips({ name: 'goal', labelId: 'l-goal', label: 'What do you want from working with me?', list: GOAL })}
              <div className="f">
                <label htmlFor="markets">Markets you follow <small>(optional)</small></label>
                <input id="markets" name="markets" type="text" placeholder="For example NQ, ES, SPX" value={v.markets ?? ''} onChange={(e) => set('markets', e.target.value)} />
              </div>
              <div className="nav-b">
                <button type="button" className="btn btn-line" onClick={prev}>← Back</button>
                <button type="button" className="btn btn-gold" onClick={next}>Continue →</button>
              </div>
            </fieldset>

            <fieldset className={'fs' + (!done && step === 3 ? ' on' : '')}>
              <legend>Your commitment</legend>
              {Chips({ name: 'hours', labelId: 'l-hrs', label: 'Hours per week you can give to this', list: HOURS })}
              <div className="f">
                <label htmlFor="challenge">What is your biggest challenge right now?</label>
                <textarea id="challenge" name="challenge" value={v.challenge ?? ''} onChange={(e) => set('challenge', e.target.value)} aria-invalid={err.challenge ? true : undefined} />
                <p className="err" id="e-challenge">{err.challenge ?? ''}</p>
              </div>
              <div className="f">
                <label htmlFor="why">Why should I choose you? <small>(optional)</small></label>
                <textarea id="why" name="why" value={v.why ?? ''} onChange={(e) => set('why', e.target.value)} />
              </div>
              <div className="hp" aria-hidden="true">
                <label htmlFor="site">Leave this empty</label>
                <input id="site" name="site" type="text" tabIndex={-1} autoComplete="off" value={v.site ?? ''} onChange={(e) => set('site', e.target.value)} />
              </div>
              <label className="check">
                <input type="checkbox" id="consent" name="consent" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
                <span>I agree to be contacted. I understand this is education, not financial advice.</span>
              </label>
              <p className="err" id="e-consent">{err.consent ?? ''}</p>
              <div className="nav-b">
                <button type="button" className="btn btn-line" onClick={prev}>← Back</button>
                <button type="submit" className="btn btn-gold" id="send" disabled={sending}>{sending ? 'Sending...' : 'Book my session'}</button>
              </div>
            </fieldset>

            <div className={'done' + (done ? ' on' : '')} id="done" role="status" aria-live="polite" tabIndex={-1} ref={doneRef}>
              {done && (
                <>
                  <h3>{done.real ? 'Session request received' : 'Preview mode'}</h3>
                  <p>
                    {done.real
                      ? 'Thank you. I will review it personally and be in touch if there is a fit.'
                      : 'This form is not connected to a CRM yet, so nothing was sent. This is exactly what the CRM would receive, including the fit score and tier used for filtering.'}
                  </p>
                  {!done.real && (
                    <>
                      <pre id="payload">{JSON.stringify(done.data, null, 2)}</pre>
                      <div><button type="button" className="btn btn-line" onClick={copyPayload}>{copied ? 'Copied' : 'Copy payload'}</button></div>
                    </>
                  )}
                </>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
