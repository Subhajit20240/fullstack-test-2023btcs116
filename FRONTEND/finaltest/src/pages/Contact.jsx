import React, { useMemo, useState } from 'react';
import { Section } from '../components/layout/Layout.jsx';
import { useApp } from '../context/AppContext.jsx';

function ContactForm() {
  const { apiBase } = useApp();
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [state, setState] = useState({ loading: false, success: null, errors: null });

  const canSubmit = useMemo(() => {
    return (
      form.name.trim().length >= 2 &&
      /.+@.+\..+/.test(form.email) &&
      form.subject.trim().length >= 3 &&
      form.message.trim().length >= 10
    );
  }, [form]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!canSubmit) return;
    setState({ loading: true, success: null, errors: null });
    try {
      const res = await fetch(`${apiBase}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setState({ loading: false, success: null, errors: data.errors || { general: data.message || 'Failed' } });
      } else {
        setState({ loading: false, success: 'Thanks! We will get back to you shortly.', errors: null });
        setForm({ name: '', email: '', phone: '', subject: '', message: '' });
      }
    } catch (err) {
      setState({ loading: false, success: null, errors: { general: 'Network error' } });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6 bg-white/90 backdrop-blur border rounded-2xl p-6 shadow-lg">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Name</label>
          <input className="mt-1 w-full border rounded-md px-3 py-2" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} />
        </div>
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input type="email" className="mt-1 w-full border rounded-md px-3 py-2" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))} />
        </div>
        <div>
          <label className="block text-sm font-medium">Phone (optional)</label>
          <input className="mt-1 w-full border rounded-md px-3 py-2" value={form.phone} onChange={e=>setForm(f=>({...f,phone:e.target.value}))} />
        </div>
      </div>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Subject</label>
          <input className="mt-1 w-full border rounded-md px-3 py-2" value={form.subject} onChange={e=>setForm(f=>({...f,subject:e.target.value}))} />
        </div>
        <div>
          <label className="block text-sm font-medium">Message</label>
          <textarea rows={5} className="mt-1 w-full border rounded-md px-3 py-2" value={form.message} onChange={e=>setForm(f=>({...f,message:e.target.value}))} />
        </div>
        <div className="flex items-center gap-3">
          <button disabled={!canSubmit || state.loading} type="submit" className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 text-white disabled:opacity-50 hover:from-emerald-700 hover:to-teal-700 transition-colors">
            {state.loading ? 'Sending...' : 'Send message'}
          </button>
          {state.errors?.general && <p className="text-red-600 text-sm">{state.errors.general}</p>}
          {state.success && <p className="text-emerald-700 text-sm">{state.success}</p>}
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm text-red-600">
          {state.errors && Object.entries(state.errors).filter(([k])=>k!=='general').map(([k,v])=> (
            <div key={k}>{String(v)}</div>
          ))}
        </div>
      </div>
    </form>
  );
}

export default function Contact() {
  return (
    <>
      <section className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h1 className="text-3xl md:text-5xl font-extrabold">Our Contact</h1>
          <p className="mt-3 text-emerald-50/90 max-w-2xl">We are here to help you every step of the way.</p>
        </div>
      </section>
      <Section title="Get In Touch">
        <div className="grid md:grid-cols-3 gap-6 items-start">
          <div className="md:col-span-2">
            <ContactForm />
          </div>
          <div className="space-y-4">
            <div className="p-5 rounded-xl border bg-white">
              <div className="font-semibold">Chat With Us</div>
              <p className="text-sm text-slate-600 mt-1">Our support team is friendly and quick.</p>
            </div>
            <div className="p-5 rounded-xl border bg-white">
              <div className="font-semibold">Call Us</div>
              <p className="text-sm text-slate-600 mt-1">+91 98765 43210</p>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
