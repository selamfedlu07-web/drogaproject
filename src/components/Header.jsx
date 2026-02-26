// components/Header.jsx
import React from 'react';
import './Header.css';

const Header = ({ onNavigate, currentPage }) => {
  const handleNavClick = (page) => {
    onNavigate(page);
  };

  return (
    <header className="header">
      <div className="header-container">
        <div 
          className="logo" 
          onClick={() => handleNavClick('header')}
          style={{ cursor: 'pointer' }}
        >
          <h1>DROGA CONSULTING</h1>
        </div>
        
        <nav className="nav-menu">
          <ul>
            <li 
              className={currentPage === 'home' ? 'active' : ''}
              onClick={() => handleNavClick('home')}
            >
              HOME
            </li>
            <li 
              className={currentPage === 'about' ? 'active' : ''}
              onClick={() => handleNavClick('about')}
            >
              ABOUT US
            </li>
            <li>SERVICES</li>
            <li 
              className={currentPage === 'media' ? 'active' : ''}
              onClick={() => handleNavClick('media')}
            >
              MEDIA
            </li>
            <li>CAREERS</li>
            <li 
              className={currentPage === 'contact' ? 'active' : ''}
              onClick={() => handleNavClick('contact')}
            >
              CONTACT US
            </li>
          </ul>
        </nav>
        
        <div className="search-container">
          <input type="text" placeholder="Type here to search" />
        </div>
      </div>
    </header>
  );
};

export default Header;