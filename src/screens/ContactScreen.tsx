import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Mail, Phone } from 'lucide-react';

export function ContactScreen() {
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' });
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;
  let endpointHost = 'not configured';
  if (endpoint) { try { endpointHost = new URL(endpoint, window.location.href).host; } catch { endpointHost = 'invalid URL'; } }
  const update = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setValues((current) => ({ ...current, [event.target.name]: event.target.value }));

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(''); setStatus('');
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    if (!endpoint) { setError('Contact delivery is not configured. Set VITE_CONTACT_ENDPOINT to a real form endpoint.'); return; }
    setSending(true);
    try {
      const response = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('The message could not be delivered. Please try again later.');
      setStatus('message sent // thank you'); setValues({ name: '', email: '', subject: '', message: '' }); form.reset();
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'The message could not be delivered.'); }
    finally { setSending(false); }
  }

  return <div className="contact-layout">
    <aside className="contact-sidebar"><div className="sidebar-section-title"><span>▾</span><b>contacts</b></div><p><Mail /> professional email to add</p><p><Phone /> contact number to add</p><div className="sidebar-section-title social-tree-title"><span>▾</span><b>find-me-also-in</b></div><div className="external-links"><span>↗ LinkedIn // link to add</span><span>↗ GitHub // link to add</span></div></aside>
    <section className="contact-main" aria-label="Contact form and message preview"><div className="editor-tabs"><span>contact</span><div><span>_contact-me</span><button aria-label="Close current file">×</button></div></div><div className="contact-content"><form className="contact-form" onSubmit={submit} noValidate={false}><label>_name:<input name="name" autoComplete="name" value={values.name} onChange={update} placeholder="Your name" required /></label><label>_email:<input name="email" type="email" autoComplete="email" value={values.email} onChange={update} placeholder="you@example.com" required /></label><label>_subject:<input name="subject" value={values.subject} onChange={update} placeholder="How can I help?" required /></label><label>_message:<textarea name="message" rows={4} value={values.message} onChange={update} placeholder="your message here..." required /></label><button className="submit-message" type="submit" disabled={sending}>{sending ? 'sending...' : 'submit-message'} <ArrowUpRight size={14}/></button>{error && <p className="form-error" role="alert">{error}</p>}{status && <p className="form-success" role="status">{status}</p>}</form><aside className="message-code"><div className="code-line"><span className="line-number">01</span><code><span className="syntax-blue">const</span> message = {'{'}</code></div><div className="code-line"><span className="line-number">02</span><code>name: <span className="syntax-orange">"{values.name || 'Your name'}"</span>,</code></div><div className="code-line"><span className="line-number">03</span><code>email: <span className="syntax-orange">"{values.email || 'you@example.com'}"</span>,</code></div><div className="code-line"><span className="line-number">04</span><code>subject: <span className="syntax-orange">"{values.subject || 'Subject'}"</span>,</code></div><div className="code-line"><span className="line-number">05</span><code>message: <span className="syntax-orange">"{values.message || '...'}"</span></code></div><div className="code-line"><span className="line-number">06</span><code>{'}'};</code></div><br/><div className="code-line"><span className="line-number">08</span><code><span className="syntax-purple">await</span> send(message);</code></div><p className="code-comment">// your message preview — not sent until submitted</p><p className="endpoint-note">endpoint: {endpointHost}</p></aside></div></section>
  </div>;
}
