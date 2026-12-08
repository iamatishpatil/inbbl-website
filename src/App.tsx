import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Showcase } from './components/Showcase';
import { Features } from './components/Features';
import { DolphinStory } from './components/DolphinStory';
import { Footer } from './components/Footer';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { TermsOfService } from './components/TermsOfService';

export function App() {
  const [view, setView] = useState<'home' | 'privacy' | 'terms'>('home');

  useEffect(() => {
    const handleHash = () => {
      if (window.location.hash === '#privacy') {
        setView('privacy');
        window.scrollTo(0, 0);
      } else if (window.location.hash === '#terms') {
        setView('terms');
        window.scrollTo(0, 0);
      } else {
        if (view !== 'home') {
          setView('home');
        }
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, [view]);

  const openPrivacy = () => {
    window.location.hash = 'privacy';
    setView('privacy');
    window.scrollTo(0, 0);
  };

  const openTerms = () => {
    window.location.hash = 'terms';
    setView('terms');
    window.scrollTo(0, 0);
  };

  const closeView = () => {
    window.location.hash = '';
    setView('home');
    window.scrollTo(0, 0);
  };

  if (view === 'privacy') {
    return <PrivacyPolicy onBack={closeView} onOpenTerms={openTerms} />;
  }

  if (view === 'terms') {
    return <TermsOfService onBack={closeView} onOpenPrivacy={openPrivacy} />;
  }

  return (
    <div className="min-h-screen bg-white text-black font-sans antialiased selection:bg-inbbl-purple selection:text-white">
      <Navbar onOpenPrivacy={openPrivacy} onOpenTerms={openTerms} />
      <Hero />
      <Showcase />
      <Features />
      <DolphinStory />
      <Footer onOpenPrivacy={openPrivacy} onOpenTerms={openTerms} />
    </div>
  );
}

export default App;
