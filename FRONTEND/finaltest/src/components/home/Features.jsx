import React from 'react';
import { Section } from '../layout/Layout.jsx';

export default function Features() {
  const features = [
    { k: '98%', v: 'Patient Satisfaction' },
    { k: '30+ ', v: 'Specialists' },
    { k: '12 mins', v: 'Avg. Wait Time' },
  ];
  return (
    <Section id="features" title="Why Choose Us">
      <div className="grid md:grid-cols-3 gap-6">
        {features.map((f) => (
          <div key={f.v} className="rounded-2xl border p-6 bg-gradient-to-br from-white to-emerald-50">
            <div className="text-4xl font-extrabold bg-gradient-to-r from-emerald-700 to-teal-600 bg-clip-text text-transparent">{f.k}</div>
            <div className="text-slate-700 mt-2">{f.v}</div>
          </div>
        ))}
      </div>
    </Section>
  );
}
