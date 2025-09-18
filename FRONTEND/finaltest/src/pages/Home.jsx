import React from 'react';
import Hero from '../components/home/Hero.jsx';
import Services from '../components/home/Services.jsx';
import Doctors from '../components/home/Doctors.jsx';
import Features from '../components/home/Features.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Doctors />
      <Features />
    </>
  );
}
