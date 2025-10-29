
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Partners from './components/Partners';
import Features from './components/Features';
import IdeTemplates from './components/IdeTemplates';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-white text-gray-700 antialiased">
      <Header />
      <main>
        <Hero />
        <Partners />
        <Features />
        <IdeTemplates />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
