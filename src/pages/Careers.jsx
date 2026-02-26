import React, { useState } from 'react';
import './Careers.css';

const Careers = ({ onNavigate }) => {
  const [activeNav, setActiveNav] = useState('CAREERS');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [selectedExperience, setSelectedExperience] = useState('beginner');
  const [selectedJobType, setSelectedJobType] = useState({
    fullTime: false,
    partTime: false,
    contract: false,
    internship: false,
    freelance: false
  });
  const [selectedDatePosted, setSelectedDatePosted] = useState('');

  const handleNavClick = (navItem) => {
    setActiveNav(navItem);
    if (onNavigate) {
      onNavigate(navItem.toLowerCase().replace(' ', '-'));
    }
  };

  const skills = [
    'Landing page',
    'UI/UX Design',
    'Backend',
    'Motion Graphics',
    'Animation',
    'Database Management',
    'Data Analysis',
    'React',
    'Node.js',
    'JavaScript',
    'CSS',
    'HTML',
    'Python',
    'GraphQL',
    'Java',
    'Digital Marketing',
    'SEO',
    'WordPress'
  ];

  const handleSkillClick = (skill) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter(s => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const handleExperienceChange = (e) => {
    setSelectedExperience(e.target.value);
  };

  const handleJobTypeToggle = (type) => {
    setSelectedJobType({
      ...selectedJobType,
      [type]: !selectedJobType[type]
    });
  };

  const handleDateSelect = (date) => {
    setSelectedDatePosted(date);
  };

  const clearAllFilters = () => {
    setSelectedSkills([]);
    setSelectedExperience('beginner');
    setSelectedJobType({
      fullTime: false,
      partTime: false,
      contract: false,
      internship: false,
      freelance: false
    });
    setSelectedDatePosted('');
    setSearchQuery('');
  };

  const clearFilter = (filterType) => {
    switch(filterType) {
      case 'skills':
        setSelectedSkills([]);
        break;
      case 'experience':
        setSelectedExperience('beginner');
        break;
      case 'jobType':
        setSelectedJobType({
          fullTime: false,
          partTime: false,
          contract: false,
          internship: false,
          freelance: false
        });
        break;
      case 'datePosted':
        setSelectedDatePosted('');
        break;
      default:
        break;
    }
  };

  return (
    <div className="careers-page">
   
      <article 
        className="careers-hero"
        style={{
          backgroundImage: 'url(/bac.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <h1>Career Openings</h1>
        
      </article>

     
      <article className="benefits-section">
        <section className="benefits-content">
          <div className="benefits-header">
            <h1>BENEFITS</h1>
            <h2>Why you Should Join Our Awesome Team</h2>
            <p>
              We're a community driven by innovation, passion, and purpose. We believe in empowering our employees to grow, lead, and make an impact in their careers and beyond.
            </p>
          </div>
          
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon" style={{ backgroundColor: '#E7F2FF' }}></div>
              <h4>Team work</h4>
              <p>
                To empower organizations across Ethiopia and beyond by providing tailored, cutting-edge solutions that drive sustainable success.
              </p>
            </div>
            
            <div className="benefit-card">
              <div className="benefit-icon" style={{ backgroundColor: '#15467B' }}></div>
              <h4>Secured Future</h4>
              <p>
                To empower organizations across Ethiopia and beyond by providing tailored, cutting-edge solutions that drive sustainable success.
              </p>
            </div>
            
            <div className="benefit-card">
              <div className="benefit-icon" style={{ backgroundColor: '#FFDFDD' }}></div>
              <h4>Learning Opportunity</h4>
              <p>
                To empower organizations across Ethiopia and beyond by providing tailored, cutting-edge solutions that drive sustainable success.
              </p>
            </div>
            
            <div className="benefit-card">
              <div className="benefit-icon" style={{ backgroundColor: '#B5D8FB' }}></div>
              <h4>Upgrade Skills</h4>
              <p>
                To empower organizations across Ethiopia and beyond by providing tailored, cutting-edge solutions that drive sustainable success.
              </p>
            </div>
          </div>
        </section>
      </article>

      
      <article className="openings-section">
        <section className="openings-header">
          <h6>CAREER OPENINGS</h6>
          <p className="openings-subtitle">
            We have different openings click to see more.
          </p>
        </section>
        
        <div className="openings-container">
          <section className="mobile-search">
            <div className="search-box">
              <input 
                type="text" 
                placeholder="Search skills..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <svg 
                width="24" 
                height="24" 
                viewBox="0 0 24 24" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                className="search-icon"
              >
                <path 
                  d="M16.7838 15.6698L20.1572 19.0424L19.0427 20.1569L15.6701 16.7835C14.4152 17.7895 12.8543 18.3366 11.2459 18.3344C7.33297 18.3344 4.15723 15.1586 4.15723 11.2457C4.15723 7.33271 7.33297 4.15698 11.2459 4.15698C15.1589 4.15698 18.3346 7.33271 18.3346 11.2457C18.3369 12.854 17.7898 14.4149 16.7838 15.6698ZM15.2038 15.0854C16.2034 14.0574 16.7616 12.6795 16.7594 11.2457C16.7594 8.19911 14.2917 5.73225 11.2459 5.73225C8.19937 5.73225 5.73249 8.19911 5.73249 11.2457C5.73249 14.2914 8.19937 16.7591 11.2459 16.7591C12.6798 16.7613 14.0577 16.2031 15.0857 15.2035L15.2038 15.0854Z" 
                  fill="#4a4a4aff"
                />
              </svg>
              <button className="filter-toggle">
                <svg 
                  width="45" 
                  height="45" 
                  viewBox="0 0 45 45" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect x="1.5" y="1.5" width="42" height="42" rx="21" stroke="#15467B" strokeWidth="3"/>
                  <path d="M14 18H17" stroke="#15467B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M14 28H20" stroke="#15467B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M29 28H32" stroke="#15467B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M26 18H32" stroke="#15467B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M17 18C17 17.0681 17 16.6022 17.1522 16.2346C17.3552 15.7446 17.7446 15.3552 18.2346 15.1522C18.6022 15 19.0681 15 20 15C20.9319 15 21.3978 15 21.7654 15.1522C22.2554 15.3552 22.6448 15.7446 22.8478 16.2346C23 16.6022 23 17.0681 23 18C23 18.9319 23 19.3978 22.8478 19.7654C22.6448 20.2554 22.2554 20.6448 21.7654 20.8478C21.3978 21 20.9319 21 20 21C19.0681 21 18.6022 21 18.2346 20.8478C17.7446 20.6448 17.3552 20.2554 17.1522 19.7654C17 19.3978 17 18.9319 17 18Z" stroke="#15467B" strokeWidth="1.5"/>
                  <path d="M23 28C23 27.0681 23 26.6022 23.1522 26.2346C23.3552 25.7446 23.7446 25.3552 24.2346 25.1522C24.6022 25 25.0681 25 26 25C26.9319 25 27.3978 25 27.7654 25.1522C28.2554 25.3552 28.6448 25.7446 28.8478 26.2346C29 26.6022 29 27.0681 29 28C29 28.9319 29 29.3978 28.8478 29.7654C28.6448 30.2554 28.2554 30.6448 27.7654 30.8478C27.3978 31 26.9319 31 26 31C25.0681 31 24.6022 31 24.2346 30.8478C23.7446 30.6448 23.3552 30.2554 23.1522 29.7654C23 29.3978 23 28.9319 23 28Z" stroke="#15467B" strokeWidth="1.5"/>
                </svg>
              </button>
            </div>
          </section>

          <div className="openings-layout">
           
            <div className="filters-sidebar">
              <div className="filter-header">
                <h2>
                  <svg 
                    width="20" 
                    height="24" 
                    viewBox="0 0 20 24" 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M13.7499 21.85C13.7999 22.225 13.6749 22.625 13.3874 22.8875C13.2718 23.0034 13.1344 23.0953 12.9832 23.158C12.832 23.2208 12.6699 23.2531 12.5062 23.2531C12.3425 23.2531 12.1804 23.2208 12.0291 23.158C11.8779 23.0953 11.7406 23.0034 11.6249 22.8875L6.61242 17.875C6.47609 17.7417 6.37243 17.5787 6.30954 17.3987C6.24666 17.2188 6.22625 17.0267 6.24992 16.8375V10.4375L0.26242 2.775C0.05943 2.51441 -0.0321631 2.18407 0.0076546 1.85616C0.0474723 1.52825 0.215463 1.22943 0.47492 1.025C0.71242 0.85 0.97492 0.75 1.24992 0.75H18.7499C19.0249 0.75 19.2874 0.85 19.5249 1.025C19.7844 1.22943 19.9524 1.52825 19.9922 1.85616C20.032 2.18407 19.9404 2.51441 19.7374 2.775L13.7499 10.4375V21.85ZM3.79992 3.25L8.74992 9.575V16.475L11.2499 18.975V9.5625L16.1999 3.25H3.79992Z" fill="#535353"/>
                  </svg>
                  Filter
                </h2>
                <button 
                  className="clear-all-btn"
                  onClick={clearAllFilters}
                >
                  Clear all
                </button>
              </div>

           
              <div className="filter-section">
                <div className="filter-section-header">
                  <h3>Skill</h3>
                  <button 
                    className="clear-btn"
                    onClick={() => clearFilter('skills')}
                  >
                    Clear
                  </button>
                </div>
                <div className="filter-search">
                  <input 
                    type="text" 
                    placeholder="Search skills..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <svg 
                    width="24" 
                    height="24" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg"
                    className="filter-search-icon"
                  >
                    <path 
                      d="M16.7838 15.6698L20.1572 19.0424L19.0427 20.1569L15.6701 16.7835C14.4152 17.7895 12.8543 18.3366 11.2459 18.3344C7.33297 18.3344 4.15723 15.1586 4.15723 11.2457C4.15723 7.33271 7.33297 4.15698 11.2459 4.15698C15.1589 4.15698 18.3346 7.33271 18.3346 11.2457C18.3369 12.854 17.7898 14.4149 16.7838 15.6698ZM15.2038 15.0854C16.2034 14.0574 16.7616 12.6795 16.7594 11.2457C16.7594 8.19911 14.2917 5.73225 11.2459 5.73225C8.19937 5.73225 5.73249 8.19911 5.73249 11.2457C5.73249 14.2914 8.19937 16.7591 11.2459 16.7591C12.6798 16.7613 14.0577 16.2031 15.0857 15.2035L15.2038 15.0854Z" 
                      fill="#4A4A4A"
                    />
                  </svg>
                </div>
                <div className="skills-list">
                  {skills.map((skill, index) => (
                    <span 
                      key={index}
                      className={`skill-tag ${selectedSkills.includes(skill) ? 'selected' : ''}`}
                      onClick={() => handleSkillClick(skill)}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              
              <div className="filter-section">
                <div className="filter-section-header">
                  <h3>Experience</h3>
                  <button 
                    className="clear-btn"
                    onClick={() => clearFilter('experience')}
                  >
                    Clear
                  </button>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="2" 
                  step="1" 
                  className="experience-slider" 
                  value={selectedExperience === 'beginner' ? 0 : selectedExperience === 'intermediate' ? 1 : 2}
                  onChange={handleExperienceChange}
                />
                <div className="slider-labels">
                  <span>Beginner</span>
                  <span>Expert</span>
                </div>
              </div>

              <div className="filter-section">
                <div className="filter-section-header">
                  <h3>Job Type</h3>
                  <button 
                    className="clear-btn"
                    onClick={() => clearFilter('jobType')}
                  >
                    Clear
                  </button>
                </div>
                
                <div className="job-type-option">
                  <span className="capitalize">Full Time</span>
                  <label className="toggle-switch">
                    <input 
                      type="checkbox" 
                      checked={selectedJobType.fullTime}
                      onChange={() => handleJobTypeToggle('fullTime')}
                    />
                    <div className="toggle-track">
                      <div className={`toggle-thumb ${selectedJobType.fullTime ? 'checked' : ''}`}></div>
                    </div>
                  </label>
                </div>
                
                <div className="job-type-option">
                  <span className="capitalize">Part Time</span>
                  <label className="toggle-switch">
                    <input 
                      type="checkbox" 
                      checked={selectedJobType.partTime}
                      onChange={() => handleJobTypeToggle('partTime')}
                    />
                    <div className="toggle-track">
                      <div className={`toggle-thumb ${selectedJobType.partTime ? 'checked' : ''}`}></div>
                    </div>
                  </label>
                </div>
                
                <div className="job-type-option">
                  <span className="capitalize">Contract</span>
                  <label className="toggle-switch">
                    <input 
                      type="checkbox" 
                      checked={selectedJobType.contract}
                      onChange={() => handleJobTypeToggle('contract')}
                    />
                    <div className="toggle-track">
                      <div className={`toggle-thumb ${selectedJobType.contract ? 'checked' : ''}`}></div>
                    </div>
                  </label>
                </div>
            
                <div className="job-type-option">
                  <span className="capitalize">Internship</span>
                  <label className="toggle-switch">
                    <input 
                      type="checkbox" 
                      checked={selectedJobType.internship}
                      onChange={() => handleJobTypeToggle('internship')}
                    />
                    <div className="toggle-track">
                      <div className={`toggle-thumb ${selectedJobType.internship ? 'checked' : ''}`}></div>
                    </div>
                  </label>
                </div>
                
                <div className="job-type-option">
                  <span className="capitalize">Freelance</span>
                  <label className="toggle-switch">
                    <input 
                      type="checkbox" 
                      checked={selectedJobType.freelance}
                      onChange={() => handleJobTypeToggle('freelance')}
                    />
                    <div className="toggle-track">
                      <div className={`toggle-thumb ${selectedJobType.freelance ? 'checked' : ''}`}></div>
                    </div>
                  </label>
                </div>
              </div>

           
              <div className="filter-section">
                <div className="filter-section-header">
                  <h3>Date Posted</h3>
                  <button 
                    className="clear-btn"
                    onClick={() => clearFilter('datePosted')}
                  >
                    Clear
                  </button>
                </div>
                <div className="date-options">
                  {['Past 24 hours', 'Past Week', 'Past Month'].map((date) => (
                    <button 
                      key={date}
                      className={`date-option ${selectedDatePosted === date ? 'active' : ''}`}
                      onClick={() => handleDateSelect(date)}
                    >
                      {date}
                    </button>
                  ))}
                </div>
              </div>
            </div>

           
            <div className="job-listings">
              <div className="active-filters">
                {selectedSkills.map(skill => (
                  <span key={skill} className="active-filter-tag">
                    {skill} ×
                  </span>
                ))}
              </div>

              <div className="no-jobs-message">
                <img src="/cerr.png" alt="No jobs available" />
                <h1>No Job Openings</h1>
                <p>
                  To empower organizations across Ethiopia and beyond by providing tailored, cutting-edge solutions that drive sustainable success.
                </p>
                <button className="contact-btn">
                  Contact Us 
                  <svg 
                    width="70" 
                    height="69" 
                    viewBox="0 0 70 69" 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect x="10.5" y="10" width="49" height="49" rx="24.5" fill="#15467B"/>
                    <path d="M40.1272 28.8429L28.8135 40.1566" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M40.1278 35.914C40.1278 35.914 41.0594 29.7747 40.1277 28.843C39.196 27.9113 33.0566 28.843 33.0566 28.843" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div className="view-more-section">
            <div className="view-more-text">
              <p>Please join us and be a part</p>
              <p>of our world.</p>
            </div>
            <section className="view-more-action">
              <p>View More</p>
              <button className="view-more-btn">
                <svg 
                  width="34" 
                  height="35" 
                  viewBox="0 0 34 35" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M22.6274 11.8429L11.3137 23.1566" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M22.6275 18.914C22.6275 18.914 23.5591 12.7747 22.6275 11.843C21.6958 10.9113 15.5564 11.843 15.5564 11.843" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
};

export default Careers;