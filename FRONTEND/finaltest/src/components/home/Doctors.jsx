import React from 'react';
import { Section } from '../layout/Layout.jsx';

export default function Doctors() {
  const docs = [
    { name: 'Dr. Ayesha Khan', spec: 'Cardiologist', img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=1200&auto=format&fit=crop' },
    { name: 'Dr. Joe Abraham', spec: 'Orthopedic', img: 'https://images.unsplash.com/photo-1550831107-1553da8c8464?q=80&w=1200&auto=format&fit=crop' },
    { name: 'Dr. Trisha Mehta', spec: 'Dermatologist', img: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=1200&auto=format&fit=crop' },
    { name: 'Dr. Riya Sen', spec: 'Pediatrician', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1200&auto=format&fit=crop' },
  ];
  return (
    <Section id="experts" title="Meet Our Expert Doctors">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {docs.map((d) => (
          <div key={d.name} className="rounded-2xl overflow-hidden bg-white border shadow-sm hover:shadow-xl transition">
            <div className="h-56 overflow-hidden">
              <img src={d.img} alt={d.name} className="w-full h-full object-cover hover:scale-105 transition-transform" />
            </div>
            <div className="p-4">
              <div className="font-semibold text-slate-900">{d.name}</div>
              <div className="text-sm text-slate-600">{d.spec}</div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
