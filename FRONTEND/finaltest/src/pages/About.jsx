import React from 'react';
import { Section } from '../components/layout/Layout.jsx';

export default function About() {
  return (
    <>
      <section className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h1 className="text-3xl md:text-5xl font-extrabold">About HealthCare+</h1>
          <p className="mt-3 text-emerald-50/90 max-w-2xl">Our mission is to empower individuals to take control of their health by providing easy access to world-class care.</p>
        </div>
      </section>
      <Section title="Our Story">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="rounded-2xl overflow-hidden border shadow-sm">
            <img src="https://images.unsplash.com/photo-1580281657527-47be4e3f6f4a?q=80&w=1600&auto=format&fit=crop" alt="Clinic building" className="w-full h-full object-cover" />
          </div>
          <div className="space-y-4">
            <p>Founded with a vision to bring compassionate care closer to families, we focus on preventive health and early diagnosis.</p>
            <p>Our specialists collaborate to provide seamless treatment plans tailored to each patient.</p>
            <ul className="grid grid-cols-2 gap-3 text-sm">
              {['Compassion','Integrity','Excellence','Innovation'].map((v)=> (
                <li key={v} className="p-3 rounded-lg bg-white border hover:shadow transition">{v}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </>
  );
}
