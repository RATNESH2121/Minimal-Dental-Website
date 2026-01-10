import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Doctors from './components/Doctors';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIReceptionist from './components/AIReceptionist';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans bg-white selection:bg-primary-200">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Doctors />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <AIReceptionist />
    </div>
  );
};

export default App;