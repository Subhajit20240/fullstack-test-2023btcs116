import React from 'react';
import { Section } from '../layout/Layout.jsx';

const SERVICES = [
  {
    key: 'cardiology',
    title: 'Cardiology',
    desc: 'Heart screening, ECG, and comprehensive cardiac care.',
    img: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1600&auto=format&fit=crop',
  },
  {
    key: 'orthopedics',
    title: 'Orthopedics',
    desc: 'Bone, joint, and sports injury treatment with rehab.',
    img: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=1600&auto=format&fit=crop',
  },
  {
    key: 'pediatrics',
    title: 'Pediatrics',
    desc: 'Compassionate care for children and teens.',
    img: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=1600&auto=format&fit=crop',
  },
  {
    key: 'dermatology',
    title: 'Dermatology',
    desc: 'Skin health, acne, and advanced cosmetic care.',
    img: 'https://images.unsplash.com/photo-1606811971618-4481b377818f?q=80&w=1600&auto=format&fit=crop',
  },
  {
    key: 'dentistry',
    title: 'Dental Care',
    desc: 'Preventive checkups, whitening, and restorations.',
    img: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1600&auto=format&fit=crop',
  },
  {
    key: 'radiology',
    title: 'Radiology',
    desc: 'Modern imaging (X‑ray, USG, CT) for precise diagnosis.',
    img: 'https://images.unsplash.com/photo-1629904853693-26379c2be73f?q=80&w=1600&auto=format&fit=crop',
  },
];

function ServiceCard({ title, desc, img }) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border bg-white shadow-sm hover:shadow-xl transition-all hover:-translate-y-0.5">
      <div className="absolute inset-0">
        <img src={img} alt="" className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/70 via-emerald-900/30 to-transparent opacity-90 group-hover:opacity-80 transition-opacity" />
      </div>

     
      <div className="relative p-5 min-h-[220px] flex flex-col justify-end">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/90 backdrop-blur border border-white/60 flex items-center justify-center text-emerald-700 shadow">
            
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </div>
          <h3 className="font-semibold text-lg text-white drop-shadow-sm">{title}</h3>
        </div>
        <p className="mt-2 text-emerald-50/90 text-sm max-w-sm">{desc}</p>

        <div className="mt-3 flex items-center gap-2 text-sm">
          <a href="#/contact" className="inline-flex items-center gap-1 text-emerald-200 hover:text-emerald-100 transition-colors">
            Explore
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg>
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Services() {
  return (
    <Section id="services" title="Services For Your Health">
      
      <div className="flex flex-wrap gap-2 mb-6">
        {['All', 'Primary Care', 'Diagnostics', 'Specialists', 'Wellness'].map((c) => (
          <span key={c} className="px-3 py-1 rounded-full text-xs border bg-white hover:bg-emerald-50 text-slate-700 border-emerald-100 transition-colors">{c}</span>
        ))}
      </div>

      
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((s) => (
          <ServiceCard key={s.key} title={s.title} desc={s.desc} img={s.img} />
        ))}
      </div>

     
      <div className="mt-10 relative overflow-hidden rounded-2xl border bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="text-lg font-semibold">Not sure which service you need?</div>
          <p className="text-emerald-50/90 text-sm">Talk to our care navigator for guidance and quick booking.</p>
        </div>
        <a href="#/contact" className="inline-flex items-center gap-2 rounded-xl bg-white text-emerald-700 font-semibold px-4 py-2 hover:shadow transition-shadow">
          Get Help
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg>
        </a>
        <div className="absolute -right-8 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
      </div>
    </Section>
  );
}
