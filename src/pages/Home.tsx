import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Clients from '../components/Clients';
import About from '../components/About';
import Contact from '../components/Contact';

const Home = () => {
  return (
    <>
      <Hero />
      <Services />
      <Clients />
      <About />
      <Contact />
    </>
  );
};

export default Home;