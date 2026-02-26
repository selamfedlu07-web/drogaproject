import React, { useState, useEffect } from 'react';
import Home from './pages/Home';
import About from './pages/About';
import Media from './pages/Media';
import Careers from './pages/Careers'; 
import Contact from './pages/Contact';
import Footer from './pages/Footer';
import ProductDesignPage from './pages/ProductDesignPage';
import SoftwareDevelopmentPage from './pages/SoftwareDevelopmentPage';
import DigitalMarketingPage from './pages/DigitalMarketingPage';


import './App.css';
import logo from './pages/logo.svg';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNavigation = (target) => {
    console.log('Navigating to:', target);
    
    if (isMobile) {
      setMobileMenuOpen(false);
    }
    setServicesDropdownOpen(false);
    
    if (target === 'product-design' || 
        target === 'software-development' || 
        target === 'digital-marketing' || 
        target === 'tele-medicine' || 
        target === 'it-managed-services' ||
        target === 'home' || 
        target === 'about' || 
        target === 'contact' || 
        target === 'media' || 
        target === 'careers') {
      setCurrentPage(target);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
  };

  const serviceOptions = [
    { name: 'Product Design', id: 'product-design' },
    { name: 'Software Development', id: 'software-development' },
    { name: 'Digital Marketing', id: 'digital-marketing' },
    { name: 'Tele Medicine', id: 'tele-medicine' },
    { name: 'IT Managed Services', id: 'it-managed-services' }
  ];
  
  const handleServiceOptionClick = (id) => {
    handleNavigation(id);
    setServicesDropdownOpen(false);
  };

  const toggleDropdown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setServicesDropdownOpen(!servicesDropdownOpen);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      case 'media':
        return <Media />;
      case 'careers':
        return <Careers />;
      case 'product-design':
        return <ProductDesignPage />;
      case 'software-development':
        return <SoftwareDevelopmentPage />;
      case 'digital-marketing':
        return <DigitalMarketingPage />;
      case 'tele-medicine':
        return <TeleMedicinePage />;
      case 'it-managed-services':
        return <ITManagedServicesPage />;
      case 'home':
      default:
        return <Home />;
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <div className="nav-container">
          <div className="logo-section">
            <div 
              className="logo-container" 
              onClick={() => handleNavigation('home')}
            >
              <img 
                src={logo} 
                alt="DROGA CONSULTING" 
                className="nav-logo-image"
              />
            </div>
            
          </div>
          
          {isMobile ? (
            <>
              <button 
                className="mobile-menu-button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                ☰
              </button>
              
              <div 
                className={`mobile-menu-overlay ${mobileMenuOpen ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              />
              
              <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`}>
                <button 
                  className={`nav-btn ${currentPage === 'about' ? 'active' : ''}`}
                  onClick={() => handleNavigation('about')}
                >
                  ABOUT US
                </button>
                
                <div className="mobile-services-dropdown">
                  <button 
                    className="nav-btn"
                    onClick={toggleDropdown}
                  >
                    SERVICES
                    <span className="dropdown-arrow">▼</span>
                  </button>
                  
                  {servicesDropdownOpen && (
                    <div className="mobile-services-list">
                      {serviceOptions.map((option, index) => (
                        <button
                          key={index}
                          className={`service-option ${currentPage === option.id ? 'active' : ''}`}
                          onClick={() => handleServiceOptionClick(option.id)}
                        >
                          {option.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              
                <button 
                  className={`nav-btn ${currentPage === 'media' ? 'active' : ''}`}
                  onClick={() => handleNavigation('media')}
                >
                  MEDIA
                </button>
                
                <button 
                  className={`nav-btn ${currentPage === 'careers' ? 'active' : ''}`}
                  onClick={() => handleNavigation('careers')}
                >
                  CAREERS
                </button>
                
                <button 
                  className={`nav-btn ${currentPage === 'contact' ? 'active' : ''}`}
                  onClick={() => handleNavigation('contact')}
                >
                  CONTACT US
                </button>
              </div>
            </>
          ) : (
            <div className="nav-menu-wrapper">
              <nav className="nav-menu">
                <button 
                  className={`nav-btn ${currentPage === 'about' ? 'active' : ''}`}
                  onClick={() => handleNavigation('about')}
                >
                  ABOUT US
                </button>
                
                <div className="services-dropdown-container">
                  <button 
                    className={`nav-btn ${servicesDropdownOpen ? 'active' : ''}`}
                    onClick={toggleDropdown}
                  >
                    SERVICES
                    <span className="dropdown-arrow">▼</span>
                  </button>
                  
                  {servicesDropdownOpen && (
                    <div className="services-dropdown">
                      {serviceOptions.map((option, index) => (
                        <button
                          key={index}
                          className={`service-option ${currentPage === option.id ? 'active' : ''}`}
                          onClick={() => handleServiceOptionClick(option.id)}
                        >
                          {option.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                
                <button 
                  className={`nav-btn ${currentPage === 'media' ? 'active' : ''}`}
                  onClick={() => handleNavigation('media')}
                >
                  MEDIA
                </button>
                
                <button 
                  className={`nav-btn ${currentPage === 'careers' ? 'active' : ''}`}
                  onClick={() => handleNavigation('careers')}
                >
                  CAREERS
                </button>
                
                <button 
                  className={`nav-btn ${currentPage === 'contact' ? 'active' : ''}`}
                  onClick={() => handleNavigation('contact')}
                >
                  CONTACT US
                </button>
              </nav>
            </div>
          )}
        </div>
      </header>

      <main className="main-content">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;