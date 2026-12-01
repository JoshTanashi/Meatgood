import { useState } from 'react';
import { sendForm } from '../lib/forms.js';

/** Form with real sending, success and error states. */
export default function Form({ kind, submit = 'Send', success, children, className = 'form' }) {
  const [state, setState] = useState('idle');
  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setState('sending');
    try {
      await sendForm(kind, form);
      form.reset();
      setState('ok');
    } catch (err) {
      setState(err.message === 'not-configured' ? 'off' : 'err');
    }
  };
  return (
    <form className={className} onSubmit={onSubmit}>
      {children}
      <input className="hp" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn btn-p" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : submit}</button>
      <div aria-live="polite">
        {state === 'ok' && <p className="status ok">{success}</p>}
        {state === 'err' && <p className="status err">Sorry, that didn't send. Check your connection and try again, or WhatsApp or call us.</p>}
        {state === 'off' && <p className="status err">This form isn't switched on yet. Please WhatsApp or call the store for now.</p>}
      </div>
    </form>
  );
}
