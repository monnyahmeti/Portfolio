import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import ServiceDetail from './components/ServiceDetail';
import { SERVICES } from './constants';
import { Service } from './types';

function App() {
  const [route, setRoute] = useState<'home' | 'service-detail'>('home');
  const [activeService, setActiveService] = useState<Service | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      
      if (hash.startsWith('#service/')) {
        const serviceId = hash.replace('#service/', '');
        const foundService = SERVICES.find(s => s.id === serviceId);
        
        if (foundService) {
          setActiveService(foundService);
          setRoute('service-detail');
          window.scrollTo(0, 0);
          return;
        }
      } 
      
      // Default to home if no specific sub-route matches
      setRoute('home');
    };

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);
    
    // Check initial hash
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleBackToHome = () => {
    window.location.hash = '';
  };

  return (
    <Layout>
      {route === 'service-detail' && activeService ? (
        <ServiceDetail 
          service={activeService} 
          onBack={handleBackToHome} 
        />
      ) : (
        <>
          <Hero />
          <About />
          <Services />
          <Portfolio />
          <Testimonials />
          <Contact />
        </>
      )}
    </Layout>
  );
}

export default App;