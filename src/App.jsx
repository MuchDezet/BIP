import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Bar from './components/Bar';
import Why from './components/Why';
import How from './components/How';
import Product from './components/Products';
import News from './components/News';
import Load from './components/Load';
import Loading from './components/Loading';
import Footer from './components/Footer';
import CompanyProfile from './pages/Compro';
import Docs from './pages/Docs';
import Des from './pages/Des';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState('home'); // Initialize to 'home'

  // Effect to handle initial loading and URL-based navigation
  useEffect(() => {
    // Simulate initial loading
    const loadingTimer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    // Ensure home is loaded initially by setting or clearing hash
    if (window.location.hash) {
      window.location.hash = ''; // Clear any existing hash
    }
    setCurrentPage('home'); // Explicitly set to home

    return () => clearTimeout(loadingTimer);
  }, []);

  // Handle navigation
  const handleNavigate = (page) => {
    setCurrentPage(page);
    // Update URL hash to persist navigation state
    window.location.hash = page;
  };

  // Render content based on current page
  const renderContent = () => {
    if (isLoading) {
      return <Loading />;
    }

    switch (currentPage) {
      case 'compro':
        return <CompanyProfile />;
      case 'docs':
        return <Docs />;
      case 'des':
        return <Des />;
      case 'home':
      default:
        return (
          <>
            <div id="hero"><Hero /></div>
            <div id="bar"><Bar /></div>
            <div id="why"><Why /></div>
            <div id="how"><How /></div>
            <div id="products"><Product /></div>
            <div id="news"><News /></div>
            <div id="load"><Load /></div>
          </>
        );
    }
  };

  return (
    <>
      <Navbar onNavigate={handleNavigate} currentPage={currentPage} />
      {renderContent()}
      <Footer />
    </>
  );
}

export default App;