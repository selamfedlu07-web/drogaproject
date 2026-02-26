import React, { useState } from 'react';
import './Home.css';

// Import your local image - FIXED SYNTAX
import homImage from './hom.jpg'; // or hom.png depending on your file type

const Home = ({ onNavigate }) => {
  const [showServices, setShowServices] = useState(false);
  const [activeNav, setActiveNav] = useState('HOME');
  const [searchQuery, setSearchQuery] = useState('');
  const [servicesDropdown, setServicesDropdown] = useState(false);

  const services = [
    {
      id: 'product-design',
      title: "PRODUCT DESIGN",
      description: "We craft user-centric designs that blend aesthetics and functionality, ensuring seamless experiences across digital platforms.",
      details: "From concept to execution, our designs are tailored to meet your business goals and delight your users."
    },
    {
      id: 'software-development',
      title: "SOFTWARE DEVELOPMENT",
      description: "We deliver robust, scalable, and innovative software solutions tailored to your business needs.",
      details: "Our team ensures high performance, security, and seamless integration to drive efficiency and growth"
    },
    {
      id: 'digital-marketing',
      title: "DIGITAL MARKETING",
      description: "We craft data-driven digital marketing strategies to amplify your brand's online presence.",
      details: "From SEO to social media marketing, we create campaigns that deliver measurable results"
    },
    {
      id: 'tele-medicine',
      title: "TELE MEDICINE",
      description: "We provide cutting-edge telemedicine solutions that connect patients with healthcare providers effectively.",
      details: "Our platform opens a new service platform which is designed for modern healthcare delivery"
    },
    {
      id: 'it-managed-services',
      title: "IT MANAGED SERVICES",
      description: "We provide comprehensive solutions to streamline operations and optimize infrastructure.",
      details: "From IT support and system integration to cloud management and network design, we ensure your business runs efficiently and securely."
    },
    {
      id: 'cms',
      title: "CMS",
      description: "Our Complaint Management System is a powerful tool designed to streamline customer support.",
      details: "Our Complaint Management System (CMS) is a powerful tool designed to streamline customer support and issue resolution."
    }
  ];

  const works = [
    {
      title: "Design and implementation",
      details: "Planning network architecture. Implementing LAN, WAN, and VPN solutions."
    },
    {
      title: "Product Design",
      subtitle: "Software Development"
    },
    {
      title: "Project 2023"
    }
  ];

  const team = [
    {
      initials: "BA",
      name: "Berhan Assefa",
      position: "Chief Technology Officer",
      description: "We deliver enterprise-grade digital solutions that drive operational excellence and strategic growth, focusing on secure, scalable platforms that empower organizations to lead with agility and insight."
    }
  ];

  // Partners data
  const partners = [
    { name: "Partner 1" },
    { name: "Partner 2" },
    { name: "Partner 3" },
    { name: "Partner 4" }
  ];

  // Background images for Home page sections - using your local image for hero section
  const homeBackgroundImages = {
    heroBg: homImage, // Using your local image
    whoWeAreBg: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80",
    taglineBg: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80",
    valuesBg: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80",
    partnersBg: "https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80",
    servicesBg: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80",
    worksBg: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80",
    teamBg: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80"
  };

  const handleNavClick = (navItem) => {
    setActiveNav(navItem);
    
    if (navItem === 'SERVICES') {
      setServicesDropdown(!servicesDropdown);
    } else if (navItem === 'ABOUT US') {
      onNavigate('about');
    } else if (navItem === 'HOME') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (onNavigate) onNavigate('home');
    } else if (navItem === 'CONTACT US') {
      onNavigate('contact');
    } else if (navItem === 'MEDIA' || navItem === 'CAREERS') {
      alert(`${navItem} page would open here`);
    } else {
      setServicesDropdown(false);
    }
  };

  const handleServiceClick = (serviceId) => {
    setServicesDropdown(false);
    setActiveNav('SERVICES');
    
    setTimeout(() => {
      const element = document.getElementById('services');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      alert(`Searching for: ${searchQuery}`);
    }
  };

  return (
    <div className="home-page">
      {/* Hero Section with Your Local Background Image */}
      <section className="hero-section">
        <div 
          className="hero-background"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${homeBackgroundImages.heroBg})`
          }}
        >
          <div className="hero-overlay"></div>
          <div className="hero-content">
            <div className="hero-main">
              <div className="hero-logo">
                <h1>DROGA</h1>
                <h1 className="logo-highlight">CONSULTING</h1>
              </div>
              
              <div className="hero-description">
                <p>
                  Welcome to Droga Consulting, where innovation meets expertise established in 2023 
                  in the heart of Ethiopia. Droga Consulting is committed to transforming the way 
                  businesses operate, grow, and excel in the dynamic and rapidly evolving market landscape.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHO WE ARE Section with Background Image */}
      <section 
        className="who-we-are-section"
        style={{
          backgroundImage: `linear-gradient(rgba(26, 26, 46, 0.9), rgba(26, 26, 46, 0.9)), url(${homeBackgroundImages.whoWeAreBg})`
        }}
      >
        <div className="container">
          <div className="who-we-are-header">
            <h1>WHO WE ARE</h1>
          </div>
          
          <div className="who-we-are-content">
            <p className="who-we-are-intro">
              At Droga Consulting, our team of experts in product design and software development.
            </p>
            
            <p className="who-we-are-mission">
              Our mission is to empower organizations across Ethiopia and beyond by providing tailored, 
              cutting-edge solutions that drive sustainable success.
            </p>
          </div>
        </div>
      </section>

      {/* One Team Tagline Section with Background Image */}
      <section 
        className="tagline-section"
        style={{
          backgroundImage: `linear-gradient(rgba(248, 249, 250, 0.9), rgba(248, 249, 250, 0.9)), url(${homeBackgroundImages.taglineBg})`
        }}
      >
        <div className="container">
          <div className="tagline-content">
            <h2 className="tagline-title">One Team, Infinite Possibilities</h2>
            <p className="tagline-subtitle">
              Where individual excellence meets collective brilliance to create extraordinary solutions
            </p>
            
            <div className="stats-container">
              <div className="stat-item">
                <h3>35+</h3>
                <p>TEAM MEMBERS</p>
              </div>
              <div className="stat-item">
                <h3>50+</h3>
                <p>PROJECTS</p>
              </div>
              <div className="stat-item">
                <h3>100%</h3>
                <p>DEDICATION</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Goal Section with Background Image */}
      <section 
        className="values-section"
        style={{
          backgroundImage: `linear-gradient(rgba(248, 249, 250, 0.95), rgba(248, 249, 250, 0.95)), url(${homeBackgroundImages.valuesBg})`
        }}
      >
        <div className="container">
          <div className="values-grid">
            <div 
              className="value-card"
              style={{
                background: 'linear-gradient(135deg, #ffffff, #f8f9fa)',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                borderTop: '4px solid #4e54c8'
              }}
            >
              <h2 style={{ color: '#4e54c8' }}>Our Mission</h2>
              <p>
                To empower organizations across Ethiopia and beyond by providing tailored, 
                cutting edge solutions that drive sustainable success.
              </p>
            </div>
            
            <div 
              className="value-card"
              style={{
                background: 'linear-gradient(135deg, #ffffff, #f8f9fa)',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                borderTop: '4px solid #ff6b6b'
              }}
            >
              <h2 style={{ color: '#ff6b6b' }}>Our Vision</h2>
              <p>
                To be the leading consulting firm in Ethiopia recognized for our innovative 
                approach and expertise in driving business transformation.
              </p>
            </div>
            
            <div 
              className="value-card"
              style={{
                background: 'linear-gradient(135deg, #ffffff, #f8f9fa)',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                borderTop: '4px solid #4ECDC4'
              }}
            >
              <h2 style={{ color: '#4ECDC4' }}>Our Goal</h2>
              <p>
                To empower businesses with cutting-edge technology and design solutions 
                that drive innovation, enhance efficiency, and deliver exceptional value.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section with Background Image */}
      <section 
        className="partners-section"
        style={{
          backgroundImage: `linear-gradient(rgba(26, 26, 46, 0.95), rgba(26, 26, 46, 0.95)), url(${homeBackgroundImages.partnersBg})`
        }}
      >
        <div className="container">
          <div className="partners-header">
            <h1>OUR PARTNERS</h1>
            <p className="partners-subtitle">
              TOGETHER, WE CREATE IMPACTFUL SOLUTIONS THAT DRIVE INNOVATION AND SUCCESS.
            </p>
          </div>
          
          <div className="partners-logos">
            {partners.map((partner, index) => (
              <div 
                key={index} 
                className="partner-logo"
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)'
                }}
              >
                <div className="partner-placeholder">
                  <span>{partner.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section with Background Image */}
      <section 
        id="services" 
        className="services-section"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.95)), url(${homeBackgroundImages.servicesBg})`
        }}
      >
        <div className="container">
          <div className="section-header">
            <h1>SERVICES</h1>
            <p className="section-subtitle">
              WE OFFER COMPREHENSIVE SOLUTIONS, THIS ARE OUR SERVICES LIST
            </p>
          </div>
          
          <div className="services-content">
            {services.map((service, index) => (
              <div key={service.id} className="service-detail">
                <h2>{service.title}</h2>
                <p>{service.description}</p>
                <p className="service-details">{service.details}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Works Section with Background Image */}
      <section 
        className="works-section"
        style={{
          backgroundImage: `linear-gradient(rgba(248, 249, 250, 0.95), rgba(248, 249, 250, 0.95)), url(${homeBackgroundImages.worksBg})`
        }}
      >
        <div className="container">
          <div className="works-header">
            <h1>SOME OF OUR WORKS</h1>
            <p className="works-year">2023-2024</p>
            <p className="works-subtitle">
              DISCOVER THE INNOVATIVE SOLUTIONS AND CREATIVE PROJECTS THAT DEFINE WHO WE ARE.
            </p>
          </div>
          
          <div className="works-content">
            {works.map((work, index) => (
              <div key={index} className="work-item">
                <h3>{work.title}</h3>
                {work.subtitle && <p className="work-subtitle">{work.subtitle}</p>}
                {work.details && <p className="work-details">{work.details}</p>}
              </div>
            ))}
          </div>
          
          <div className="works-buttons">
            <button className="view-works-btn">VIEW WORKS</button>
            <button className="view-more-btn">VIEW MORE</button>
          </div>
        </div>
      </section>

      {/* Team Section with Background Image */}
      <section 
        id="team" 
        className="team-section"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.95)), url(${homeBackgroundImages.teamBg})`
        }}
      >
        <div className="container">
          <div className="section-header">
            <h1>OUR TEAM</h1>
            <p className="section-subtitle">Meet the Experts Behind Our Success</p>
          </div>
          
          <div className="team-content">
            {team.map((member, index) => (
              <div key={index} className="team-member">
                <div className="member-initials">
                  <span>{member.initials}</span>
                </div>
                <div className="member-info">
                  <h3>{member.name}</h3>
                  <p className="member-description">{member.description}</p>
                  <p className="member-position">{member.position}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;