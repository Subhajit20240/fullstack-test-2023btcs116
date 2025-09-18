import React from 'react';


export function Section({ id, title, children, className = '' }) {
  const sectionRef = React.useRef(null);
  const [isVisible, setIsVisible] = React.useState(false);

  React.useEffect(() => {
    const target = sectionRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`py-20 scroll-mt-28 md:scroll-mt-36 transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
    >
      <div className="max-w-6xl mx-auto px-6">
        {title && (
          <h2 className="text-3xl md:text-4xl font-extrabold mb-8 bg-gradient-to-r from-emerald-700 to-teal-600 bg-clip-text text-transparent">{title}</h2>
        )}
        <div className="text-slate-700">{children}</div>
      </div>
    </section>
  );
}

export function Header() {
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <header className="bg-white/80 backdrop-blur border-b sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <a className="font-bold text-emerald-700" href="#/">HealthCare+</a>

        <button
          className="md:hidden p-2 rounded-lg border text-slate-700 hover:bg-slate-50"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen(v => !v)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>

        <nav className="hidden md:flex gap-4 text-sm items-center">
          <a href="#/about" className="hover:text-emerald-700 transition-colors">About</a>
          <a href="#/" className="hover:text-emerald-700 transition-colors">Services</a>
          <a href="#/" className="hover:text-emerald-700 transition-colors">Features</a>
          <a href="#/contact" className="hover:text-emerald-700 transition-colors">Contact</a>
          <a
            href="#/contact"
            className="ml-2 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-3 py-2 font-semibold shadow hover:shadow-md transition-shadow"
          >
            Book Now
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg>
          </a>
        </nav>
      </div>

   
      {open && (
        <div className="md:hidden border-t bg-white/95 backdrop-blur">
          <div className="max-w-6xl mx-auto px-6 py-3 flex flex-col gap-2 text-sm">
            <a href="#/" className="py-2" onClick={() => setOpen(false)}>Home</a>
            <a href="#/about" className="py-2" onClick={() => setOpen(false)}>About</a>
            <a href="#/" className="py-2" onClick={() => setOpen(false)}>Services</a>
            <a href="#/" className="py-2" onClick={() => setOpen(false)}>Features</a>
            <a href="#/contact" className="py-2" onClick={() => setOpen(false)}>Contact</a>
            <a
              href="#/contact"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-3 py-2 font-semibold"
              onClick={() => setOpen(false)}
            >
              Book Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-10 bg-slate-900 text-slate-200">
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-8">
        <div>
          <div className="text-xl font-bold">HealthCare+</div>
          <p className="text-sm text-slate-400 mt-2">Modern care. Human touch.</p>
        </div>
        <div>
          <div className="font-semibold mb-2">Services</div>
          <ul className="space-y-1 text-sm text-slate-400">
            <li>Cardiology</li>
            <li>Orthopedics</li>
            <li>Pediatrics</li>
            <li>Dermatology</li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-2">Resources</div>
          <ul className="space-y-1 text-sm text-slate-400">
            <li>FAQs</li>
            <li>Patient Guide</li>
            <li>Insurance</li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-2">Contact</div>
          <p className="text-sm text-slate-400">123 Care Street, Wellness City</p>
          <p className="text-sm text-slate-400">support@healthcareplus.test</p>
        </div>
      </div>
      <div className="border-t border-slate-700 py-4 text-center text-xs text-slate-400">© {new Date().getFullYear()} HealthCare+. All rights reserved.</div>
    </footer>
  );
}
