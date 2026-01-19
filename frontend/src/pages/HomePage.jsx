import React from 'react';
import Hero from '../components/Hero';
import Poles from '../components/Poles';
import Services from '../components/Services';
import Why from '../components/Why';
import Products from '../components/Products';
import Contact from '../components/Contact';

function HomePage() {
  return (
    <>
      <Hero />
      <Poles />
      <Services />
      <Why />
      <Products />
      <Contact />
    </>
  );
}

export default HomePage;
