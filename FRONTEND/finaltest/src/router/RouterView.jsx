import React, { useEffect, useState } from 'react';
import Home from '../pages/Home.jsx';
import About from '../pages/About.jsx';
import Contact from '../pages/Contact.jsx';

export default function RouterView() {
  const [path, setPath] = useState(() => (window.location.hash?.slice(1) || '/'));
  useEffect(() => {
    const onHash = () => setPath(window.location.hash?.slice(1) || '/');
    window.addEventListener('hashchange', onHash);
    if (!window.location.hash) {
      window.location.hash = '#/';
    }
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  switch (path) {
    case '/about':
      return <About />;
    case '/contact':
      return <Contact />;
    case '/':
    default:
      return <Home />;
  }
}
