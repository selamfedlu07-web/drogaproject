import React, { useRef, useState, useEffect } from 'react';
import './About.css';
import './Media.css';

const About = () => {
  const [teamMembers, setTeamMembers] = useState([]);
  const [partners, setPartners] = useState([]);
  const [aboutUs, setAboutUs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const teamScrollRef = useRef(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log(' Fetching from API...');
      
      const API_URL = import.meta.env.VITE_API_LINK || 'https://consulting.risegmbh.com/api';
      const url = `${API_URL}/about`;
      
      console.log(' Fetching from:', url);
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log(' API Response:', data);
     
      if (data && data.data) {
        const apiData = data.data;
        
        if (apiData.Aboutus && Array.isArray(apiData.Aboutus)) {
          console.log('Found Aboutus:', apiData.Aboutus.length, 'items');
          setAboutUs(apiData.Aboutus);
        }
       
        if (apiData.Partners && Array.isArray(apiData.Partners)) {
          console.log(' Found Partners:', apiData.Partners.length, 'partners');
          setPartners(apiData.Partners);
        }
        
        if (apiData.Teams && Array.isArray(apiData.Teams)) {
          console.log(' Found Teams:', apiData.Teams.length, 'members');
          setTeamMembers(apiData.Teams);
        } else {
          console.log(' No Teams array found in API');
          setTeamMembers([]);
        }
      } else {
        console.log(' Unexpected API structure:', data);
        setError('Invalid API response structure');
      }
      
    } catch (err) {
      console.error(' Error fetching data:', err);
      setError(err.message || 'Failed to load data');
    } finally {
      setLoading(false);
    }
  };


  const marqueeItems = partners.length > 0 
    ? [...partners, ...partners, ...partners, ...partners] 
    : [];

  const scrollTeamLeft = () => {
    if (teamScrollRef.current) {
      teamScrollRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
  };

  const scrollTeamRight = () => {
    if (teamScrollRef.current) {
      teamScrollRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
  };

  if (loading) {
    return (
      <div className="about-page">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="about-page">
        <div className="error-container">
          <p>Error: {error}</p>
          <button onClick={() => window.location.reload()}>Retry</button>
        </div>
      </div>
    );
  }

  return (
 <div className="about-page">
 
      <section className="about-hero-section">
        <div 
          className="about-hero-background"
          style={{
            backgroundImage: 'url(/droga.jpg)'
          
         
          }}
        >
          <div className="about-hero-content">
            <div className="about-hero-main">
              <div className="about-hero-header">
                <h1>
                  <span>Who We Are</span>
                </h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      {aboutUs.length > 0 && (
        <section 
          className="who-we-are-content-section"
          style={{
            backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.98)), url(/droga.jpg)'
          }}
        >
          <div className="container">
            <div className="content-wrapper">
              <div className="content-left">
                <h6>Who we are</h6>
                {aboutUs.map((about, index) => (
                  <div key={about.id || index}>
                    <p className="intro-text">
                      At Droga Consulting, our team of experts in product design and software development.
                    </p>
                    <p className="mission-text">
                      Our mission is to empower organizations across Ethiopia and beyond by providing tailored, cutting-edge solutions that drive sustainable success.
                    </p>
                    {about.image_url && about.image_url.map((img, i) => (
                      <img 
                        key={i} 
                        src={img} 
                        alt="About us" 
                        style={{ display: 'none' }} 
                      />
                    ))}
                  </div>
                ))}
              </div>
              
              <div className="content-right">
                <div className="values-grid">
                  <div className="value-card">
                    <div className="value-icon">
                      <svg width="50" height="50" viewBox="0 0 75 75" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M71.336 21.2733C71.0026 20.5788 70.1692 20.2871 69.4887 20.6205C68.7942 20.9538 68.5025 21.7872 68.8358 22.4678C75.1695 35.7056 72.4472 51.5961 62.0577 61.9856C55.4879 68.5557 46.7786 72.1671 37.5008 72.1671C28.223 72.1671 19.514 68.5556 12.9581 61.9856C6.38835 55.4294 2.77713 46.7059 2.77713 37.4418C2.77713 28.1778 6.38844 19.44 12.9581 12.8838C23.348 2.49338 39.2236 -0.22867 52.4741 6.11917C53.7797 6.73034 55.0298 7.46651 56.2382 8.24436L53.5436 10.939C53.2797 11.203 53.1408 11.5502 53.1408 11.9253V17.3841C51.8908 16.4118 50.5574 15.5367 49.1545 14.8283C39.2793 9.74443 27.3613 11.6058 19.5004 19.4538C9.56922 29.3854 9.56922 45.54 19.5004 55.4716C24.459 60.4304 30.9873 62.9168 37.5014 62.9168C44.0155 62.9168 50.5439 60.4304 55.5024 55.4716C63.364 47.6097 65.2256 35.6918 60.1276 25.8162C59.7804 25.1356 58.947 24.8716 58.2525 25.2189C57.5719 25.5662 57.308 26.4135 57.6552 27.0941C62.1833 35.9005 60.5304 46.513 53.53 53.5137C44.6824 62.3618 30.2923 62.3618 21.4447 53.5137C12.5971 44.6656 12.597 30.2749 21.4447 21.4269C28.4451 14.4262 39.0564 12.7732 47.8631 17.3015C49.5298 18.1488 51.0855 19.2183 52.5022 20.4823L45.9186 27.0663C44.4463 25.8717 42.7518 24.9967 40.9461 24.5243C36.3347 23.2743 31.3624 24.5938 27.9871 27.983C22.7508 33.2196 22.7508 41.7346 27.9871 46.9707C30.5984 49.5821 34.043 50.9017 37.4739 50.9017C40.9047 50.9017 44.3493 49.5959 46.9606 46.9707C50.3497 43.5953 51.6692 38.6227 50.4191 34.0112C50.2247 33.275 49.4607 32.8305 48.7107 33.0388C47.9745 33.2333 47.5301 33.9972 47.7383 34.7473C48.7245 38.4005 47.6828 42.3453 45.0021 45.0257C40.8491 49.1789 34.0984 49.1789 29.9453 45.0257C25.7922 40.8725 25.7923 34.1215 29.9453 29.9682C32.626 27.2874 36.5568 26.2317 40.2374 27.2318C41.5847 27.5791 42.8486 28.2042 43.9598 29.0515L36.5011 36.5105C35.9594 37.0523 35.9594 37.9274 36.5011 38.469C36.7789 38.7468 37.1261 38.8719 37.4873 38.8719C37.8484 38.8719 38.1957 38.7329 38.4735 38.469L55.0859 21.8558H63.0169C63.392 21.8558 63.7392 21.703 64.0031 21.453L72.5175 12.9383C72.9203 12.5354 73.0314 11.9382 72.823 11.4242C72.6147 10.9103 72.1008 10.563 71.5452 10.563H64.4198V3.43735C64.4198 2.88173 64.0865 2.36782 63.5587 2.15944C63.0448 1.95108 62.4475 2.0622 62.0447 2.46502L58.225 6.28488C56.7667 5.31251 55.2387 4.40967 53.6554 3.65963C39.3488 -3.18826 22.195 -0.243515 10.9864 10.966C3.90261 18.0501 0 27.4672 0 37.4967C0 47.5261 3.90297 56.9288 10.9864 64.0131C18.0698 71.0974 27.4868 75 37.5016 75C47.5164 75 56.9329 71.0968 64.0311 64.0131C75.2539 52.7898 78.1847 35.6351 71.337 21.3421L71.336 21.2733ZM63.0439 13.2864H68.1969L62.4605 19.023H55.9185V12.4807L61.6549 6.74402V11.8973C61.6549 12.6613 62.2799 13.2864 63.0439 13.2864Z" fill="#15467B"/>
                      </svg>
                    </div>
                    <h4>Our Mission</h4>
                    <p>To empower organizations across Ethiopia and beyond by providing tailored, cutting-edge solutions that drive sustainable success.</p>
                  </div>
                  
                  <div className="value-card">
                    <div className="value-icon">
                      <svg width="50" height="50" viewBox="0 0 79 73" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M32.7998 9.98217e-06C32.5639 0.000107982 32.332 0.0616864 32.1269 0.178713C31.9218 0.29574 31.7505 0.464203 31.6298 0.6676C31.5092 0.870997 31.4432 1.10235 31.4384 1.33901C31.4337 1.57566 31.4903 1.8095 31.6027 2.01762L34.6807 7.73692L31.6027 13.4562C31.4928 13.664 31.4383 13.8967 31.4443 14.1318C31.4504 14.3669 31.5168 14.5965 31.6372 14.7983C31.7576 15.0001 31.9278 15.1674 32.1315 15.2838C32.3352 15.4003 32.5654 15.4621 32.7998 15.4631H48.818V21.508L32.0097 51.8605L22.5228 34.7293C22.4058 34.5161 22.2341 34.3382 22.0255 34.2138C21.8169 34.0895 21.5789 34.0233 21.3363 34.0221C21.0919 34.0214 20.8517 34.0867 20.6411 34.2111C20.4305 34.3355 20.2571 34.5145 20.1391 34.7293L0.170364 70.8091C0.0558041 71.0168 -0.00287335 71.2508 0.000108213 71.4881C0.00308977 71.7254 0.0676275 71.9578 0.187368 72.1625C0.307108 72.3672 0.477922 72.5371 0.682993 72.6554C0.888064 72.7738 1.12032 72.8365 1.3569 72.8374H22.7037H77.6431C77.8797 72.8365 78.1119 72.7738 78.317 72.6554C78.5221 72.5371 78.6929 72.3672 78.8126 72.1625C78.9324 71.9578 78.9969 71.7254 78.9999 71.4881C79.0029 71.2508 78.9442 71.0168 78.8296 70.8091L51.5422 21.508V14.102V1.36111C51.5407 0.998717 51.3959 0.651739 51.1394 0.396491C50.883 0.141242 50.536 -0.00137418 50.1748 9.98217e-06H32.7998ZM35.0824 2.7329H48.818V12.7303H35.0824L37.4236 8.38279C37.5316 8.18284 37.5882 7.959 37.5882 7.73157C37.5882 7.50414 37.5316 7.28031 37.4236 7.08036L35.0824 2.7329ZM50.1748 24.6706L75.3206 70.1019H25.0262L33.1963 55.3433L33.1989 55.333L50.1748 24.6706ZM21.3363 38.2095L30.4507 54.6734L21.9083 70.1019H3.67941L21.3363 38.2095Z" fill="#15467B"/>
                      </svg>
                    </div>
                    <h4>Our Goal</h4>
                    <p>To empower businesses with cutting-edge technology and design solutions that drive innovation, enhance efficiency, and deliver exceptional value.</p>
                  </div>
                  
                  <div className="value-card">
                    <div className="value-icon">
                      <svg width="50" height="50" viewBox="0 0 97 59" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M95.6992 28.5167C94.8798 27.3694 74.3945 0 48.5 0C22.6055 0 2.12004 27.3692 1.30087 28.5167C0.809214 29.1722 0.809214 29.8278 1.30087 30.4833C2.1203 31.6306 22.6055 59 48.5 59C74.3945 59 94.88 31.6308 95.6992 30.4833C96.1908 29.8278 96.1908 29.1722 95.6992 28.5167ZM74.7218 29.5C74.7218 43.922 62.922 55.7217 48.5 55.7217C34.0781 55.7217 22.2783 43.922 22.2783 29.5C22.2783 15.078 34.0781 3.27824 48.5 3.27824C62.922 3.27824 74.7218 15.078 74.7218 29.5ZM4.74222 29.5C7.20056 26.3861 15.2309 17.0447 26.2115 10.3256C21.6227 15.4061 19.0006 22.1254 19.0006 29.5C19.0006 36.8746 21.6227 43.43 26.0477 48.6744C15.2318 41.9551 7.03609 32.4494 4.74222 29.5ZM70.7885 48.6744C75.3773 43.5939 77.9995 36.8746 77.9995 29.5C77.9995 22.1254 75.3773 15.57 70.9524 10.3256C81.933 17.0449 89.9631 26.3859 92.4217 29.5C89.9633 32.6139 81.7691 41.9553 70.7885 48.6744Z" fill="#15467B"/>
                        <path d="M25.0684 29.5008C25.0684 32.2868 27.1988 34.4174 29.9849 34.4174C32.1154 34.4174 33.9182 33.1063 34.5737 31.1397H38.3432C38.9987 35.2368 42.2764 38.5145 46.3735 39.17V42.9394C44.4069 43.595 43.0958 45.3978 43.0958 47.5283C43.0958 50.3143 45.2263 52.4448 48.0124 52.4448C50.7985 52.4448 52.929 50.3144 52.929 47.5283C52.929 45.3978 51.6179 43.595 49.6513 42.9394V39.17C53.7484 38.5145 57.0261 35.2368 57.6816 31.1397H61.451C62.1066 33.1063 63.9094 34.4174 66.0399 34.4174C68.8259 34.4174 70.9564 32.2869 70.9564 29.5008C70.9564 26.7147 68.826 24.5842 66.0399 24.5842C63.9094 24.5842 62.1066 25.8953 61.451 27.8619H57.6816C57.0261 23.7648 53.7484 20.4871 49.6513 19.8316V16.0621C51.6179 15.4066 52.929 13.6038 52.929 11.4733C52.929 8.68733 50.7985 6.55676 48.0124 6.55676C45.2263 6.55676 43.0958 8.68723 43.0958 11.4733C43.0958 13.6038 44.4069 15.4066 46.3735 16.0621V19.8316C42.2764 20.4871 38.9987 23.7648 38.3432 27.8619H34.5737C33.9182 25.8953 32.1154 24.5842 29.9849 24.5842C27.1989 24.5842 25.0684 26.7147 25.0684 29.5008ZM48.0124 49.1671C47.0291 49.1671 46.3735 48.5116 46.3735 47.5283C46.3735 46.5449 47.0291 45.8894 48.0124 45.8894C48.9957 45.8894 49.6513 46.5449 49.6513 47.5283C49.6513 48.5116 48.9957 49.1671 48.0124 49.1671ZM66.0404 27.8625C67.0237 27.8625 67.6792 28.518 67.6792 29.5013C67.6792 30.4846 67.0237 31.1402 66.0404 31.1402C65.0571 31.1402 64.4015 30.4846 64.4015 29.5013C64.4015 28.518 65.0571 27.8625 66.0404 27.8625ZM48.0124 9.83448C48.9957 9.83448 49.6513 10.49 49.6513 11.4733C49.6513 12.4567 48.9957 13.1122 48.0124 13.1122C47.0291 13.1122 46.3735 12.4567 46.3735 11.4733C46.3735 10.49 47.0291 9.83448 48.0124 9.83448ZM48.0124 22.9454C51.6179 22.9454 54.5678 25.8953 54.5678 29.5008C54.5678 33.1063 51.6179 36.0562 48.0124 36.0562C44.4069 36.0562 41.457 33.1063 41.457 29.5008C41.457 25.8953 44.4069 22.9454 48.0124 22.9454ZM29.9844 27.8619C30.9677 27.8619 31.6233 28.5175 31.6233 29.5008C31.6233 30.4841 30.9677 31.1397 29.9844 31.1397C29.0011 31.1397 28.3456 30.4841 28.3456 29.5008C28.3456 28.5175 29.0011 27.8619 29.9844 27.8619Z" fill="#15467B"/>
                      </svg>
                    </div>
                    <h4>Our Vision</h4>
                    <p>To be the leading consulting firm in Ethiopia recognized for our innovative approach and expertise in driving business transformation.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

   
      {partners.length > 0 && (
        <section 
          className="partners-section"
          style={{
            backgroundImage: 'linear-gradient(rgba(21, 70, 123, 0.9), rgba(21, 70, 123, 0.95)), url(/droga.jpg)',
            padding: '40px 0',
            overflow: 'hidden'
          }}
        >
          <div className="container">
            <div className="partners-header">
              <h4>Our Partners</h4>
              <p className="partners-subtitle">
                Together, we create impactful solutions that drive innovation and success.
              </p>
            </div>
            
            <div className="marquee-container" style={{
              width: '100%',
              overflow: 'hidden',
              marginTop: '30px'
            }}>
              <div className="marquee-track" style={{
                display: 'flex',
                animation: 'scroll 30s linear infinite',
                gap: '40px',
                width: 'fit-content'
              }}>
                {marqueeItems.map((partner, index) => {
            
                  const imageUrl = partner.image_url || partner.image || '';
                  
                  return (
                    <div key={partner.id || index} className="marquee-item" style={{
                      flex: '0 0 auto',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '5px 0'
                    }}>
                      {imageUrl ? (
                        <img 
                          src={imageUrl} 
                          alt={partner.title || partner.name || 'Partner'}
                          style={{
                            maxHeight: '70px',     
                            maxWidth: '100px',     
                            objectFit: 'contain'
                          }}
                          onError={(e) => {
                            console.log('Image failed to load:', imageUrl);
                            e.target.style.display = 'none';
                          }}
                        />
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

             <style>{`
            @keyframes scroll {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
          `}</style>
        </section>
      )}

    
      <section 
        className="cto-section"
        style={{
          backgroundImage: 'linear-gradient(rgba(251, 251, 251, 0.95), rgba(251, 251, 251, 0.98)), url(/main-BgSIEsYw.jpg)'
        }}
      >
        <div className="container">
          <div className="cto-wrapper">
            <div className="cto-profile">
              <div className="profile-image">
                <img 
                  src="https://admin.drogaconsulting.com/storage/81/01K800G50FZ9S2ZT8TK7Q09M5K.webp" 
                  alt="Berhan Assefa"
                />
              </div>
              <div className="profile-social">
                <a href="mailto:" target="_blank" rel="noopener noreferrer">
                  <svg width="26" height="27" viewBox="0 0 26 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect y="0.5" width="26" height="26" rx="13" fill="#15467B"/>
                    <path d="M5.91699 9L10.8137 11.9377C12.619 13.0208 13.3817 13.0208 15.187 11.9377L20.0837 9" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
                    <path d="M5.92816 14.6067C5.97447 16.9059 5.99762 18.0554 6.79884 18.9071C7.60005 19.7586 8.71514 19.7882 10.9453 19.8476C12.3198 19.8842 13.6808 19.8842 15.0553 19.8476C17.2855 19.7882 18.4006 19.7586 19.2019 18.9071C20.0031 18.0554 20.0262 16.9059 20.0725 14.6067C20.0874 13.8674 20.0874 13.1326 20.0725 12.3933C20.0262 10.0941 20.0031 8.94457 19.2019 8.093C18.4006 7.24142 17.2855 7.21176 15.0553 7.15243C13.6808 7.11586 12.3198 7.11586 10.9453 7.15242C8.71514 7.21175 7.60005 7.24141 6.79883 8.09299C5.99761 8.94456 5.97447 10.0941 5.92816 12.3933C5.91327 13.1326 5.91327 13.8674 5.92816 14.6067Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
                  </svg>
                </a>
                <span className="divider"></span>
                <span>Linkedin</span>
                <a href="https://www.linkedin.com/in/berhan-assefa/" target="_blank" rel="noopener noreferrer">
                  <svg width="22" height="23" viewBox="0 0 22 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="1" y="2" width="20" height="19" rx="9.5" fill="#15467B"/>
                    <path d="M14.5359 7.9641L7.46484 15.0352" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M14.5357 12.3842C14.5357 12.3842 15.1179 8.54715 14.5356 7.96484C13.9533 7.38254 10.1162 7.96484 10.1162 7.96484" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </div>
            </div>
            
            <div className="cto-quote">
              <p className="quote-text">
                "We deliver enterprise-grade digital solutions that drive operational excellence and strategic growth, focusing on secure, scalable platforms that empower organizations to lead with agility and insight."
              </p>
              <div className="quote-author">
                <p className="author-name">Berhan Assefa</p>
                <p className="author-position">Chief Technology Officer</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      {teamMembers.length > 0 ? (
        <section className="team-section">
          <div className="container">
            <div className="team-header">
              <h1>OUR TEAM</h1>
              <p className="team-subtitle">Meet the Experts Behind Our Success</p>
            </div>
            
            <div className="team-carousel">
              <div className="carousel-controls">
                <button className="carousel-btn prev-btn" onClick={scrollTeamLeft} aria-label="Scroll left">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
                  </svg>
                </button>
                <button className="carousel-btn next-btn" onClick={scrollTeamRight} aria-label="Scroll right">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                  </svg>
                </button>
              </div>
              
              <div className="team-scroll-container" ref={teamScrollRef}>
                {teamMembers.map((member, index) => (
                  <div key={member.id || index} className="team-member-card">
                    <div className="member-image">
                      <img 
                        src={member.image_url?.[0] || member.image || ''} 
                        alt={member.name || 'Team member'}
                        loading="lazy"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/200x200?text=' + (member.name || 'Team');
                        }}
                      />
                    </div>
                    <div className="member-info">
                      <h3>{member.name || ''}</h3>
                      <p className="member-position">{member.Job_title || member.position || ''}</p>
                      {member.description && <p className="member-description">{member.description}</p>}
                      <div className="member-social">
                        {member.social_links && member.social_links.map((link, idx) => 
                          link.link ? (
                            <a 
                              key={idx}
                              href={link.link} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              style={{ marginRight: '10px' }}
                            >
                              {link.name === 1 ? '' : ''}
                            </a>
                          ) : null
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="team-section">
          <div className="container">
            <div className="team-header">
              <h1>OUR TEAM</h1>
              <p className="team-subtitle">Meet the Experts Behind Our Success</p>
            </div>
            <div className="text-center py-10">
              <p>No team data available</p>
            </div>
          </div>
        </section>
      )}


      <section 
        className="stats-banner"
        style={{
          backgroundImage: 'url(/main-BgSIEsYw.jpg)'
        }}
      >
        <div className="banner-overlay"></div>
        <div className="banner-content">
          <h3>One Team, <span>Infinite Possibilities</span></h3>
          <p className="banner-text">
            Where individual excellence meets collective brilliance to create extraordinary solutions
          </p>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">35+</div>
              <div className="stat-label">Team Members</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Projects</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">100%</div>
              <div className="stat-label">Dedication</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;