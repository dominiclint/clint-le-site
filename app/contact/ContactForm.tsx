'use client';
import { useState } from 'react';
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { site, waLink } from '@/lib/site';

const types = ['Business website', 'Landing page', 'E-commerce store', 'Portfolio site', 'WordPress / custom', 'Redesign'];
const budgets = ['Not sure yet', 'Starter', 'Mid-range', 'Premium'];

export default function ContactForm() {
  const [f, setF] = useState({ name: '', email: '', type: types[0], budget: budgets[0], timeline: '', message: '' });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const body = `Hi Clint, I'm ${f.name || '[name]'}.\n\nProject: ${f.type}\nBudget: ${f.budget}\nTimeline: ${f.timeline || 'flexible'}\nEmail: ${f.email || '[email]'}\n\n${f.message}`;
  return (
    <form className="form" onSubmit={e => { e.preventDefault(); window.open(waLink(body), '_blank'); }}>
      <div className="field-row">
        <label>Your name<input required value={f.name} onChange={set('name')} placeholder="Ada Okafor" /></label>
        <label>Email<input type="email" required value={f.email} onChange={set('email')} placeholder="you@company.com" /></label>
      </div>
      <fieldset>
        <legend>What do you need?</legend>
        <div className="radio-chips">{types.map(t => <label key={t} className={f.type === t ? 'on' : ''}><input type="radio" name="type" checked={f.type === t} onChange={() => setF({ ...f, type: t })} />{t}</label>)}</div>
      </fieldset>
      <div className="field-row">
        <label>Budget range<select value={f.budget} onChange={set('budget')}>{budgets.map(b => <option key={b}>{b}</option>)}</select></label>
        <label>Ideal launch date<input value={f.timeline} onChange={set('timeline')} placeholder="e.g. End of next month" /></label>
      </div>
      <label>Tell me about the project<textarea rows={5} value={f.message} onChange={set('message')} placeholder="What does your business do? Who is the site for? Any websites you love?" /></label>
      <div className="form-actions">
        <button className="btn btn-lime" type="submit"><MessageCircle size={18} /> Send via WhatsApp <ArrowUpRight size={18} /></button>
        <a className="btn btn-ghost" href={`mailto:${site.email}?subject=${encodeURIComponent('Project enquiry: ' + f.type)}&body=${encodeURIComponent(body)}`}><Mail size={18} /> Send by email</a>
      </div>
    </form>
  );
}
