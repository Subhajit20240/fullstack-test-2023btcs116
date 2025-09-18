import React from 'react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden text-white">
      
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-800 via-teal-800 to-emerald-700" />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/40 via-emerald-900/20 to-transparent" />
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-emerald-400/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-teal-400/30 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-6 pt-16 pb-12">
        <div className="grid md:grid-cols-2 gap-10 items-center">
      
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-3 py-1 text-xs md:text-sm">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-300" />
              ISO 9001 Certified • NABL Lab • 24/7 Emergency
            </p>

            <h1 className="mt-4 text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-xl">
              World‑class
              <span className="block bg-gradient-to-r from-emerald-200 to-teal-200 bg-clip-text text-transparent">Healthcare</span>
              that puts you first
            </h1>

            <p className="mt-4 text-emerald-50/90 max-w-xl">
              Expert physicians, modern facilities, and compassionate professionals.
              Book same‑day appointments and get personalized treatment plans.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href="#/contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-emerald-800 font-semibold shadow/50 shadow-white/10 hover:shadow-white/20 transition-shadow"
                aria-label="Book a consultation"
              >
                Book Consultation
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-80">
                  <path d="M5 12h14"/><path d="M12 5l7 7-7 7"/>
                </svg>
              </a>
              <a
                href="#/"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-white/30 text-white hover:bg-white/10 transition-colors"
                aria-label="Explore our services"
              >
                Explore Services
              </a>
            </div>

            
            <ul className="mt-8 grid grid-cols-2 gap-3 max-w-lg text-sm">
              {[
                'Same‑day Appointments',
                'Advanced Diagnostics',
                'Personalized Care Plans',
                'Insurance Assistance',
              ].map((t) => (
                <li key={t} className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-lg px-3 py-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-emerald-200">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  <span>{t}</span>
                </li>
              ))}
            </ul>

            
            <div className="mt-6 flex flex-wrap gap-6 text-emerald-50/90 text-sm">
              <div className="flex items-center gap-2">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-emerald-200"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <span className="font-semibold">4.9/5</span>
                <span className="ml-1">12k+ reviews</span>
              </div>
              <div className="flex items-center gap-2">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-emerald-200"><circle cx="12" cy="7" r="4"/><path d="M6 21v-2a6 6 0 0 1 12 0v2"/></svg>
                <span className="font-semibold">30+</span>
                <span className="ml-1">Specialists</span>
              </div>
              <div className="flex items-center gap-2">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-emerald-200"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <span className="font-semibold">24/7</span>
                <span className="ml-1">Emergency</span>
              </div>
            </div>
          </div>

        
          <div className="relative">
           
            <div className="absolute inset-0 bg-white/10 rounded-3xl blur-2xl" />
            <img
              className="relative rounded-3xl w-full h-full object-cover shadow-2xl border border-white/20"
              src="https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=1600&auto=format&fit=crop"
              alt="Modern clinic interior"
              loading="eager"
            />

            
            <div className="absolute -top-3 -right-3 bg-white/90 backdrop-blur text-emerald-900 rounded-xl px-3 py-2 shadow-lg border border-white/60">
              <div className="flex items-center gap-1 text-sm font-semibold">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#059669"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                4.9 Patient Rating
              </div>
            </div>

          
            <div className="absolute left-3 bottom-3 bg-white/90 backdrop-blur text-emerald-900 rounded-2xl p-4 shadow-xl border border-white/70 w-[min(90%,240px)]">
              <div className="text-xs uppercase tracking-wide text-emerald-600 font-semibold">Next Available Slot</div>
              <div className="mt-1 font-bold">Today, 04:30 PM</div>
              <a href="#/contact" className="mt-3 inline-flex items-center gap-2 text-sm text-emerald-700 hover:text-emerald-800">
                Book now
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg>
              </a>
            </div>

          
            <div className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur text-emerald-900 rounded-full px-4 py-2 shadow-xl border border-white/70 hidden md:flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2"><path d="M22 16.92V21a2 2 0 0 1-2.18 2A19.72 19.72 0 0 1 3 5.18 2 2 0 0 1 5 3h4.09a2 2 0 0 1 2 1.72l.5 3a2 2 0 0 1-1 2.11l-2.2 1.1a16 16 0 0 0 6.9 6.9l1.1-2.2a2 2 0 0 1 2.11-1l3 .5a2 2 0 0 1 1.72 2z"/></svg>
              <span className="text-sm font-semibold">Emergency: +91 98765 43210</span>
            </div>
          </div>
        </div>

        
        <div className="mt-12 opacity-90">
          <div className="text-emerald-50/80 text-xs uppercase tracking-widest">Trusted by leading providers</div>
          <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4 items-center">
            {[1,2,3,4,5,6].map((i) => (
              <div key={i} className="h-8 flex items-center justify-center rounded bg-white/5 border border-white/10">
                <div className="w-24 h-3 bg-white/30 rounded" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
