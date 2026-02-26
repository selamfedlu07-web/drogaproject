import React, { useState, useEffect, useRef } from 'react';
import './Home.css';
import Media from './Media';
import Careers from './Careers';
import Contact from './Contact';
import ProductDesignPage from './ProductDesignPage';

const Home = ({ onNavigate }) => {
  const [showServices, setShowServices] = useState(false);
  const [activeNav, setActiveNav] = useState('HOME');
  const [searchQuery, setSearchQuery] = useState('');
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [currentPage, setCurrentPage] = useState('Home');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showScrollDown, setShowScrollDown] = useState(true);
  const [marqueePaused, setMarqueePaused] = useState(false);

  const teamScrollRef = useRef(null);

  const services = [
    {
      id: 'product-design',
      title: "PRODUCT DESIGN",
      icon: "https://admin.drogaconsulting.com/storage/46/01K74GE816BWJECH74P44AQXPX.png",
      description: "We craft user-centric designs that blend aesthetics and functionality, ensuring seamless experiences across digital platforms. From concept to execution, our designs are tailored to meet your business goals and delight your users."
    },
    {
      id: 'digital-marketing',
      title: "DIGITAL MARKETING",
      icon: "https://admin.drogaconsulting.com/storage/48/01K74GFF9GH9YHDYAZGFZRX5DX.png",
      description: "We craft data-driven digital marketing strategies to amplify your brand's online presence. From SEO and social media management to targeted campaigns, we help you reach and engage your audience effectively."
    },
    {
      id: 'software-development',
      title: "SOFTWARE DEVELOPMENT",
      icon: "https://admin.drogaconsulting.com/storage/44/01K74G8WY0CKHAD63DPVZXMZ2W.png",
      description: "We deliver robust, scalable, and innovative software solutions tailored to your business needs. Our team ensures high performance, security, and seamless integration to drive efficiency and growth"
    },
    {
      id: 'tele-medicine',
      title: "TELE MEDICINE",
      icon: "https://admin.drogaconsulting.com/storage/45/01K74GDYAXAJ9JYH15Q5PS9AK5.png",
      description: "We provide cutting-edge telemedicine solutions that connect patients with healthcare providers effortlessly. Our platforms ensure secure, reliable, and user-friendly virtual consultations, enhancing access to quality care anytime, anywhere."
    },
    {
      id: 'it-managed-services',
      title: "IT MANAGED SERVICES",
      icon: "https://admin.drogaconsulting.com/storage/47/01K74GEP91DYYNXRZ92G3TV53W.png",
      description: "We provide comprehensive solutions to streamline operations and optimize infrastructure. From IT support and system integration to cloud management and network design, we ensure your business runs efficiently and securely."
    }
  ];

  const works = [
    {
      id: 1,
      title: "CMS",
      category: "Product Design",
      description: "Our Complaint Management System (CMS) is a powerful tool designed to streamline customer support and issue resolution.",
      image: "https://admin.drogaconsulting.com/storage/20/01K6WPT2ZG3G22ZX4J7PZWZD04.png",
      link: "/services/product-design"
    },
    {
      id: 2,
      title: "CMS",
      category: "Software Development",
      description: "Our Complaint Management System (CMS) is a powerful tool designed to streamline customer support and issue resolution.",
      image: "https://admin.drogaconsulting.com/storage/29/01K715C2ZXD87F46KJCK2816BB.svg",
      link: "/services/software-development"
    },
    {
      id: 3,
      title: "Network Services",
      category: "IT Managed Services",
      description: "Design and Implementation: Planning network architecture. Implementing LAN, WAN, and VPN solutions.",
      image: "https://admin.drogaconsulting.com/storage/60/01K7ESJ1YK6KY95CJBQ5EVXV7H.png",
      link: "/services/it-managed-services"
    }
  ];

  const mediaPosts = [
    {
      id: 1,
      category: "Business",
      title: "A strong business strategy is the foundation of success. It aligns your vision, optimizes resources, and ensures market positioning.",
      image: "https://admin.drogaconsulting.com/storage/51/01K7E81AT718694T7BWQ230RVP.jpeg",
      link: "https://www.linkedin.com/feed/update/urn:li:activity:7242804688608206848/"
    },
    {
      id: 2,
      category: "Technology",
      title: "ኢአርፒ (ERP) የዘመናዊ ንግድ የልብ ትርታ",
      image: "https://admin.drogaconsulting.com/storage/16/01K6WAXE6QMWEDY85YWSZMMHZ0.jpg",
      link: "https://www.linkedin.com/posts/droga-consulting_drogaconsulting-erp-businessgrowth-activity-7375059556525293568-1rc5"
    },
    {
      id: 3,
      category: "Technology",
      title: "Smart code Stronger businesses.",
      image: "https://admin.drogaconsulting.com/storage/15/01K6WATZT4A8BT7SB93HRR71S2.jpg",
      link: "https://www.drogaconsulting.com/hasjdklhsdjk"
    },
    {
      id: 4,
      category: "Technology",
      title: "We don't just provide solutions—🏗 we build relationships you can trust.",
      image: "https://admin.drogaconsulting.com/storage/14/01K6WASK0RWN55P97SH1WWMJ4B.jpg",
      link: "https://www.linkedin.com/posts/droga-consulting_drogaconsulting-consultcreateconquer-businessgrowth-activity-7379405476423319553-N86n"
    }
  ];

  const teamMembers = [
    {
      name: "Yonas G/medhin",
      position: "Admin Manager",
      linkedin: "https://www.linkedin.com/company/droga-consulting/",
      image: "https://admin.drogaconsulting.com/storage/71/01K7ETM33EHX1QR437K0H79F4F.png"
    },
    {
      name: "Addisalem Sahle",
      position: "Finance Manager",
      linkedin: "https://www.linkedin.com/company/droga-consulting/",
      image: "https://admin.drogaconsulting.com/storage/88/01K8QZ2XPTHZ7PDS89S636RN67.png"
    },
    {
      name: "Mengistu Abebe",
      position: "Project Management Team Leader",
      linkedin: "https://www.linkedin.com/in/mengistuabebe06",
      image: "https://admin.drogaconsulting.com/storage/62/01K7ESK4QNPT9B3M4RY5SKYRNC.png"
    },
    {
      name: "Tekletsadik Tadesse",
      position: "Technical Support Team Leader",
      linkedin: "https://www.linkedin.com/in/tekletsadik-tadesse",
      image: "https://admin.drogaconsulting.com/storage/66/01K7ESP00HVFRE0N2JQ3DMWCZV.png"
    },
    {
      name: "Amanuel Desalegn",
      position: "Software Development Team Leader",
      linkedin: "https://www.linkedin.com/in/amanuel-desalegn-bilcha/",
      image: "https://admin.drogaconsulting.com/storage/59/01K7ESD1JMZ4B98R81VJTEJBTW.png"
    },
    {
      name: "Belay Addisu",
      position: "System Administration Team Leader",
      linkedin: "https://www.linkedin.com/in/belay-addisu-2021/",
      image: "https://admin.drogaconsulting.com/storage/65/01K7ESM3H99DM723P96AWR1XPG.png"
    },
    {
      name: "Henok Melkamu",
      position: "Product Design Team Leader",
      linkedin: "https://www.linkedin.com/in/henok-melkamu-670597188/",
      image: "https://admin.drogaconsulting.com/storage/92/01KCGPMWRMHD6NW04RY6WKWVH4.png"
    },
  ];

  const partnerImages = [
    "https://admin.drogaconsulting.com/storage/6/01K6W1TDKVPBBNN78P1RAYCVYN.svg",
    "https://admin.drogaconsulting.com/storage/7/01K6W1TYJPAAG57Q7ZGJYSV0TB.png",
    "https://admin.drogaconsulting.com/storage/8/01K6W1VA3JQEENG2J6208BB6CB.png",
    "https://admin.drogaconsulting.com/storage/9/01K6W1VQC6XSDP17FZ2JAE86YG.png",
    "https://admin.drogaconsulting.com/storage/10/01K6W1W6E225PHD4XK20P61RA6.svg",
    "https://admin.drogaconsulting.com/storage/11/01K6W1WCWT59QSCA06NCE6P813.png",
    "https://admin.drogaconsulting.com/storage/76/01K7H1EKVG808QB5TBPTXX1BTA.png",
    "https://admin.drogaconsulting.com/storage/77/01K7H1GW71D4F9FAZ58NWG0V9W.png",
    "https://admin.drogaconsulting.com/storage/78/01K7H24T7GQK8DHZWC0T9AZXF6.png",
    "https://admin.drogaconsulting.com/storage/79/01K7H4HV74PGWVF3WJGPB77QHN.png",
    "https://admin.drogaconsulting.com/storage/82/01K80R23VAKDYKW8P41H3M083T.jpeg",
    "https://admin.drogaconsulting.com/storage/83/01K80R6SQYWSJQH0GNN40RBYFZ.svg",
    "https://admin.drogaconsulting.com/storage/84/01K80SPT1MB7V0BJPNA3YQ6524.jpg"
  ];

  const marqueeImages = [
    ...partnerImages,
    ...partnerImages,
    ...partnerImages,
    ...partnerImages,
    ...partnerImages,
    ...partnerImages,
    ...partnerImages,
    ...partnerImages,
  ];

  const stats = [
    { number: "50+", label: "Projects Completed" },
    { number: "35+", label: "Team Members" },
    { number: "100%", label: "Client Satisfaction" },
    { number: "24/7", label: "Support" }
  ];

  const team = [
    {
      initials: "BA",
      name: "Berhan Assefa",
      position: "Chief Technology Officer",
      description: "We deliver enterprise-grade digital solutions that drive operational excellence and strategic growth, focusing on secure, scalable platforms that empower organizations to lead with agility and insight.",
      image: "https://admin.drogaconsulting.com/storage/81/01K800G50FZ9S2ZT8TK7Q09M5K.webp"
    }
  ];

  const images = {
    valuesBg: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80",
    partnersBg: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80",
    teamBg: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80"
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.pageYOffset > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }

      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.pageYOffset;
      const scrollBottom = documentHeight - (scrollTop + windowHeight);

      if (scrollBottom > 100) {
        setShowScrollDown(true);
      } else {
        setShowScrollDown(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (navItem) => {
    setActiveNav(navItem);

    if (navItem === 'SERVICES') {
      setServicesDropdown(!servicesDropdown);
    } else if (navItem === 'ABOUT US') {
      setCurrentPage('About');
      if (onNavigate) onNavigate('About');
    } else if (navItem === 'HOME') {
      setCurrentPage('Home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (onNavigate) onNavigate('Home');
    } else if (navItem === 'CONTACT US') {
      setCurrentPage('Contact');
      if (onNavigate) onNavigate('Contact');
    } else if (navItem === 'MEDIA') {
      setCurrentPage('Media');
      if (onNavigate) onNavigate('Media');
    } else if (navItem === 'CAREERS') {
      setCurrentPage('Careers');
      if (onNavigate) onNavigate('Careers');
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

  const handleWorkClick = (workId) => {
    console.log(`Work ${workId} clicked`);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      alert(`Searching for: ${searchQuery}`);
    }
  };

  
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


  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message submitted successfully!');
  };

  const ArrowIcon = ({ className = "w-[30px] h-[30px]" }) => (
    <svg width="34" height="35" viewBox="0 0 34 35" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M22.6274 11.8429L11.3137 23.1566" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M22.6275 18.914C22.6275 18.914 23.5591 12.7747 22.6275 11.843C21.6958 10.9113 15.5564 11.843 15.5564 11.843" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );

  const StarIcon = ({ filled = true }) => (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 0L12.2451 6.90983H19.5106L13.6327 11.1803L15.8779 18.0902L10 13.8197L4.12215 18.0902L6.36729 11.1803L0.489435 6.90983H7.75486L10 0Z" 
        fill={filled ? "#FFD700" : "#E5E7EB"} />
    </svg>
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToBottom = () => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: 'smooth'
    });
  };

  const scrollToNextSection = () => {
    const whoWeAreSection = document.querySelector('.section-padding');
    if (whoWeAreSection) {
      whoWeAreSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const MediaArrowIcon = () => (
    <svg width="70" height="69" viewBox="0 0 70 69" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="10.5" y="10" width="49" height="49" rx="24.5" fill="#15467B"/>
      <path d="M40.1272 28.8429L28.8135 40.1566" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M40.1278 35.914C40.1278 35.914 41.0594 29.7747 40.1277 28.843C39.196 27.9113 33.0566 28.843 33.0566 28.843" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );

  const renderPage = () => {
    switch(currentPage) {
      case 'Media':
        return <Media />;
      case 'Careers':
        return <Careers />;
      case 'Contact':
        return <Contact />;
      default:
        return (
          <>
            <section id="Hero-section" className="home_her relative">
              <div className="spline-background">
                <div style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
                  <canvas width="711" height="646" style={{ display: 'block', width: '100%', height: '100%' }}></canvas>
                </div>
              </div>
              
              <div className="hero-text-container">
                <p className="text-white">DROGA</p>
                <p className="text-blue">CONSULTING</p>
              </div>
              
              <p className="hero-description-text">
                Welcome to Droga Consulting, where innovation meets expertise. Established in 2023 in the heart of Ethiopia, Droga Consulting is committed to transforming the way businesses operate, grow, and excel in the dynamic and rapidly evolving market landscape
              </p>
              
              <button 
                className="absolute right-[0.1%] bottom-0 p-0 border-0 bg-transparent cursor-pointer"
                onClick={scrollToNextSection}
              >
                <img 
                  src="/downn.png" 
                  alt="Scroll down" 
                  className="h-[76px] w-[280px]"
                />
              </button>
            </section>

            <section className="section-padding bg-light">
              <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row lg:items-start gap-8">
                  
                  <div className="flex-1">
                    <h1 className="text-2xl sm:text-4xl lg:text-[48px] uppercase font-neuwelt-bold text-primary mb-6">
                      Who we are
                    </h1>
                    <p className="text-lg sm:text-2xl lg:text-[32px] font-neuwelt-bold mt-6 lg:w-[90%]">
                      At Droga Consulting, our team of experts in product design and software development.
                    </p>
                    <p className="text-sm sm:text-base lg:text-xl font-light mt-5 text-black lg:w-[90%] font-neuwelt-ExtraLight">
                      Our mission is to empower organizations across Ethiopia and beyond by providing tailored, cutting-edge solutions that drive sustainable success.
                    </p>
                  </div>

                  <div className="flex flex-col gap-6 lg:w-[52%]">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      
                      <article className="bg-white text-primary rounded-2xl px-6 py-8 max-w-[650px] flex flex-col justify-center items-start shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <img 
                          className="w-[65px] lg:w-[50px] h-[50px] lg:h-[40px] mb-4" 
                          src="data:image/svg+xml,%3csvg%20width='75'%20height='75'%20viewBox='0%200%2075%2075'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M71.336%2021.2733C71.0026%2020.5788%2070.1692%2020.2871%2069.4887%2020.6205C68.7942%2020.9538%2068.5025%2021.7872%2068.8358%2022.4678C75.1695%2035.7056%2072.4472%2051.5961%2062.0577%2061.9856C55.4879%2068.5557%2046.7786%2072.1671%2037.5008%2072.1671C28.223%2072.1671%2019.514%2068.5556%2012.9581%2061.9856C6.38835%2055.4294%202.77713%2046.7059%202.77713%2037.4418C2.77713%2028.1778%206.38844%2019.44%2012.9581%2012.8838C23.348%202.49338%2039.2236%20-0.22867%2052.4741%206.11917C53.7797%206.73034%2055.0298%207.46651%2056.2382%208.24436L53.5436%2010.939C53.2797%2011.203%2053.1408%2011.5502%2053.1408%2011.9253V17.3841C51.8908%2016.4118%2050.5574%2015.5367%2049.1545%2014.8283C39.2793%209.74443%2027.3613%2011.6058%2019.5004%2019.4538C9.56922%2029.3854%209.56922%2045.54%2019.5004%2055.4716C24.459%2060.4304%2030.9873%2062.9168%2037.5014%2062.9168C44.0155%2062.9168%2050.5439%2060.4304%2055.5024%2055.4716C63.364%2047.6097%2065.2256%2035.6918%2060.1276%2025.8162C59.7804%2025.1356%2058.947%2024.8716%2058.2525%2025.2189C57.5719%2025.5662%2057.308%2026.4135%2057.6552%2027.0941C62.1833%2035.9005%2060.5304%2046.513%2053.53%2053.5137C44.6824%2062.3618%2030.2923%2062.3618%2021.4447%2053.5137C12.5971%2044.6656%2012.597%2030.2749%2021.4447%2021.4269C28.4451%2014.4262%2039.0564%2012.7732%2047.8631%2017.3015C49.5298%2018.1488%2051.0855%2019.2183%2052.5022%2020.4823L45.9186%2027.0663C44.4463%2025.8717%2042.7518%2024.9967%2040.9461%2024.5243C36.3347%2023.2743%2031.3624%2024.5938%2027.9871%2027.983C22.7508%2033.2196%2022.7508%2041.7346%2027.9871%2046.9707C30.5984%2049.5821%2034.043%2050.9017%2037.4739%2050.9017C40.9047%2050.9017%2044.3493%2049.5959%2046.9606%2046.9707C50.3497%2043.5953%2051.6692%2038.6227%2050.4191%2034.0112C50.2247%2033.275%2049.4607%2032.8305%2048.7107%2033.0388C47.9745%2033.2333%2047.5301%2033.9972%2047.7383%2034.7473C48.7245%2038.4005%2047.6828%2042.3453%2045.0021%2045.0257C40.8491%2049.1789%2034.0984%2049.1789%2029.9453%2045.0257C25.7922%2040.8725%2025.7923%2034.1215%2029.9453%2029.9682C32.626%2027.2874%2036.5568%2026.2317%2040.2374%2027.2318C41.5847%2027.5791%2042.8486%2028.2042%2043.9598%2029.0515L36.5011%2036.5105C35.9594%2037.0523%2035.9594%2037.9274%2036.5011%2038.469C36.7789%2038.7468%2037.1261%2038.8719%2037.4873%2038.8719C37.8484%2038.8719%2038.1957%2038.7329%2038.4735%2038.469L55.0859%2021.8558H63.0169C63.392%2021.8558%2063.7392%2021.703%2064.0031%2021.453L72.5175%2012.9383C72.9203%2012.5354%2073.0314%2011.9382%2072.823%2011.4242C72.6147%2010.9103%2072.1008%2010.563%2071.5452%2010.563H64.4198V3.43735C64.4198%202.88173%2064.0865%202.36782%2063.5587%202.15944C63.0448%201.95108%2062.4475%202.0622%2062.0447%202.46502L58.225%206.28488C56.7667%205.31251%2055.2387%204.40967%2053.6554%203.65963C39.3488%20-3.18826%2022.195%20-0.243515%2010.9864%2010.966C3.90261%2018.0501%200%2027.4672%200%2037.4418C0%2047.4165%203.90297%2056.8182%2010.9864%2063.9025C18.0698%2070.9868%2027.4868%2074.8896%2037.5016%2074.8896C47.5164%2074.8896%2056.9329%2070.9864%2064.0311%2063.9025C75.2539%2052.6792%2078.1847%2035.5245%2071.337%2021.2315L71.336%2021.2733ZM63.0439%2013.2864H68.1969L62.4605%2019.023H55.9185V12.4807L61.6549%206.74402V11.8973C61.6549%2012.6613%2062.2799%2013.2864%2063.0439%2013.2864Z'%20fill='%2315467B'/%3e%3c/svg%3e" 
                          alt="Mission Icon"
                        />
                        <h4 className="text-[24px] text-[#001833] font-neuwelt-bold mb-2 mt-2">
                          OUR MISSION
                        </h4>
                        <p className="text-start text-[16px] text-[#001833] font-neuwelt-ExtraLight">
                          To empower organizations across Ethiopia and beyond by providing tailored, cutting-edge solutions that drive sustainable success.
                        </p>
                      </article>

                      <article className="bg-white text-primary rounded-2xl px-6 py-8 max-w-[650px] flex flex-col justify-center items-start shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <img 
                          className="w-[65px] lg:w-[50px] h-[50px] lg:h-[40px] mb-4" 
                          src="data:image/svg+xml,%3csvg%20width='79'%20height='73'%20viewBox='0%200%2079%2073'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M32.7998%209.98217e-06C32.5639%200.000107982%2032.332%200.0616864%2032.1269%200.178713C31.9218%200.29574%2031.7505%200.464203%2031.6298%200.6676C31.5092%200.870997%2031.4432%201.10235%2031.4384%201.33901C31.4337%201.57566%2031.4903%201.8095%2031.6027%202.01762L34.6807%207.73692L31.6027%2013.4562C31.4928%2013.664%2031.4383%2013.8967%2031.4443%2014.1318C31.4504%2014.3669%2031.5168%2014.5965%2031.6372%2014.7983C31.7576%2015.0001%2031.9278%2015.1674%2032.1315%2015.2838C32.3352%2015.4003%2032.5654%2015.4621%2032.7998%2015.4631H48.818V21.508L32.0097%2051.8605L22.5228%2034.7293C22.4058%2034.5161%2022.2341%2034.3382%2022.0255%2034.2138C21.8169%2034.0895%2021.5789%2034.0233%2021.3363%2034.0221C21.0919%2034.0214%2020.8517%2034.0867%2020.6411%2034.2111C20.4305%2034.3355%2020.2571%2034.5145%2020.1391%2034.7293L0.170364%2070.8091C0.0558041%2071.0168%20-0.00287335%2071.2508%200.000108213%2071.4881C0.00308977%2071.7254%200.0676275%2071.9578%200.187368%2072.1625C0.307108%2072.3672%200.477922%2072.5371%200.682993%2072.6554C0.888064%2072.7738%201.12032%2072.8365%201.3569%2072.8374H22.7037H77.6431C77.8797%2072.8365%2078.1119%2072.7738%2078.317%2072.6554C78.5221%2072.5371%2078.6929%2072.3672%2078.8126%2072.1625C78.9324%2071.9578%2078.9969%2071.7254%2078.9999%2071.4881C79.0029%2071.2508%2078.9442%2071.0168%2078.8296%2070.8091L51.5422%2021.508V14.102V1.36111C51.5407%200.998717%2051.3959%200.651739%2051.1394%200.396491C50.883%200.141242%2050.536%20-0.00137418%2050.1748%209.98217e-06H32.7998ZM35.0824%202.7329H48.818V12.7303H35.0824L37.4236%208.38279C37.5316%208.18284%2037.5882%207.959%2037.5882%207.73157C37.5882%207.50414%2037.5316%207.28031%2037.4236%207.08036L35.0824%202.7329ZM50.1748%2024.6706L75.3206%2070.1019H25.0262L33.1963%2055.3433L33.1989%2055.333/L50.1748%2024.6706ZM21.3363%2038.2095L30.4507%2054.6734L21.9083%2070.1019H3.67941L21.3363%2038.2095Z'%20fill='%2315467B'/%3e%3c/svg%3e" 
                          alt="Goal Icon"
                        />
                        <h4 className="text-[24px] text-[#001833] font-neuwelt-bold mb-2 mt-2">
                          OUR GOAL
                        </h4>
                        <p className="text-start text-[16px] text-[#001833] font-neuwelt-ExtraLight">
                          To empower businesses with cutting-edge technology and design solutions that drive innovation, enhance efficiency, and deliver exceptional value.
                        </p>
                      </article>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      
                      <article className="bg-white text-primary rounded-2xl px-6 py-8 max-w-[650px] flex flex-col justify-center items-start shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <img 
                          className="w-[65px] lg:w-[50px] h-[50px] lg:h-[40px] mb-4" 
                          src="data:image/svg+xml,%3csvg%20width='97'%20height='59'%20viewBox='0%200%2097%2059'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M95.6992%2028.5167C94.8798%2027.3694%2074.3945%200%2048.5%200C22.6055%200%202.12004%2027.3692%201.30087%2028.5167C0.809214%2029.1722%200.809214%2029.8278%201.30087%2030.4833C2.1203%2031.6306%2022.6055%2059%2048.5%2059C74.3945%2059%2094.88%2031.6308%2095.6992%2030.4833C96.1908%2029.8278%2096.1908%2029.1722%2095.6992%2028.5167ZM74.7218%2029.5C74.7218%2043.922%2062.922%2055.7217%2048.5%2055.7217C34.0781%2055.7217%2022.2783%2043.922%2022.2783%2029.5C22.2783%2015.078%2034.0781%203.27824%2048.5%203.27824C62.922%203.27824%2074.7218%2015.078%2074.7218%2029.5ZM4.74222%2029.5C7.20056%2026.3861%2015.2309%2017.0447%2026.2115%2010.3256C21.6227%2015.4061%2019.0006%2022.1254%2019.0006%2029.5C19.0006%2036.8746%2021.6227%2043.43%2026.0477%2048.6744C15.2318%2041.9551%207.03609%2032.4494%204.74222%2029.5ZM70.7885%2048.6744C75.3773%2043.5939%2077.9995%2036.8746%2077.9995%2029.5C77.9995%2022.1254%2075.3773%2015.57%2070.9524%2010.3256C81.933%2017.0449%2089.9631%2026.3859%2092.4217%2029.5C89.9633%2032.6139%2081.7691%2041.9553%2070.7885%2048.6744Z'%20fill='%2315467B'/%3e%3cpath%20d='M25.0684%2029.5008C25.0684%2032.2868%2027.1988%2034.4174%2029.9849%2034.4174C32.1154%2034.4174%2033.9182%2033.1063%2034.5737%2031.1397H38.3432C38.9987%2035.2368%2042.2764%2038.5145%2046.3735%2039.17V42.9394C44.4069%2043.595%2043.0958%2045.3978%2043.0958%2047.5283C43.0958%2050.3143%2045.2263%2052.4448%2048.0124%2052.4448C50.7985%2052.4448%2052.929%2050.3144%2052.929%2047.5283C52.929%2045.3978%2051.6179%2043.595%2049.6513%2042.9394V39.17C53.7484%2038.5145%2057.0261%2035.2368%2057.6816%2031.1397H61.451C62.1066%2033.1063%2063.9094%2034.4174%2066.0399%2034.4174C68.8259%2034.4174%2070.9564%2032.2869%2070.9564%2029.5008C70.9564%2026.7147%2068.826%2024.5842%2066.0399%2024.5842C63.9094%2024.5842%2062.1066%2025.8953%2061.451%2027.8619H57.6816C57.0261%2023.7648%2053.7484%2020.4871%2049.6513%2019.8316V16.0621C51.6179%2015.4066%2052.929%2013.6038%2052.929%2011.4733C52.929%208.68733%2050.7985%206.55676%2048.0124%206.55676C45.2263%206.55676%2043.0958%208.68723%2043.0958%2011.4733C43.0958%2013.6038%2044.4069%2015.4066%2046.3735%2016.0621V19.8316C42.2764%2020.4871%2038.9987%2023.7648%2038.3432%2027.8619H34.5737C33.9182%2025.8953%2032.1154%2024.5842%2029.9849%2024.5842C27.1989%2024.5842%2025.0684%2026.7147%2025.0684%2029.5008ZM48.0124%2049.1671C47.0291%2049.1671%2046.3735%2048.5116%2046.3735%2047.5283C46.3735%2046.5449%2047.0291%2045.8894%2048.0124%2045.8894C48.9957%2045.8894%2049.6513%2046.5449%2049.6513%2047.5283C49.6513%2048.5116%2048.9957%2049.1671%2048.0124%2049.1671ZM66.0404%2027.8625C67.0237%2027.8625%2067.6792%2028.518%2067.6792%2029.5013C67.6792%2030.4846%2067.0237%2031.1402%2066.0404%2031.1402C65.0571%2031.1402%2064.4015%2030.4846%2064.4015%2029.5013C64.4015%2028.518%2065.0571%2027.8625%2066.0404%2027.8625ZM48.0124%209.83448C48.9957%209.83448%2049.6513%2010.49%2049.6513%2011.4733C49.6513%2012.4567%2048.9957%2013.1122%2048.0124%2013.1122C47.0291%2013.1122%2046.3735%2012.4567%2046.3735%2011.4733C46.3735%2010.49%2047.0291%209.83448%2048.0124%209.83448ZM48.0124%2022.9454C51.6179%2022.9454%2054.5678%2025.8953%2054.5678%2029.5008C54.5678%2033.1063%2051.6179%2036.0562%2048.0124%2036.0562C44.4069%2036.0562%2041.457%2033.1063%2041.457%2029.5008C41.457%2025.8953%2044.4069%2022.9454%2048.0124%2022.9454ZM29.9844%2027.8619C30.9677%2027.8619%2031.6233%2028.5175%2031.6233%2029.5008C31.6233%2030.4841%2030.9677%2031.1397%2029.9844%2031.1397C29.0011%2031.1397%2028.3456%2030.4841%2028.3456%2029.5008C28.3456%2028.5175%2029.0011%2027.8619%2029.9844%2027.8619Z'%20fill='%2315467B'/%3e%3c/svg%3e" 
                          alt="Vision Icon"
                        />
                        <h4 className="text-[24px] text-[#001833] font-neuwelt-bold mb-2 mt-2">
                          OUR VISION
                        </h4>
                        <p className="text-start text-[16px] text-[#001833] font-neuwelt-ExtraLight">
                          To be the leading consulting firm in Ethiopia recognized for our innovative approach and expertise in driving business transformation.
                        </p>
                      </article>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section id="services" className="services-section section">
              <div className="container mx-auto px-4">
                <div className="section-header mb-12">
                  <h1 className="text-4xl lg:text-[48px] uppercase font-neuwelt-bold text-center text-primary mb-4">
                    SERVICES
                  </h1>
                  <p className="text-lg lg:text-xl font-neuwelt-light text-center text-[#4A4B4D]">
                    WE OFFER COMPREHENSIVE SOLUTIONS, THIS ARE OUR SERVICES LIST
                  </p>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-4">
                  {services.map((service, index) => (
                    <div key={service.id} className="flex items-start justify-start gap-3 mt-12">
                      <div className="flex justify-center items-center bg-primary w-[41px] h-[41px] lg:w-[68px] lg:h-[60px] rounded-full flex-shrink-0">
                        <img 
                          src={service.icon} 
                          alt={service.title} 
                          className="w-6 h-6 lg:w-8 lg:h-8"
                        />
                      </div>
                      <div className="w-full">
                        <h6 className="text-3xl lg:text-[36px] uppercase lg:mt-4 mb-5 lg:mb-7 font-neuwelt-bold leading-[40px]">
                          <span className="text-primary">
                            {service.title.split(' ')[0]}
                          </span>{' '}
                          <span className="text-[#208CCC]">
                            {service.title.split(' ').slice(1).join(' ')}
                          </span>
                        </h6>
                        <p className="text-xl leading-[28px] text-[#4A4B4D] font-neuwelt-ExtraLight">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <article className="py-10 px-[5%] works-section">
              <section className="flex flex-col lg:flex-row justify-between items-start lg:items-center leading-[63px]">
                <div>
                  <h6 className="text-[36px] lg:text-[48px] leading-[49px] lg:leading-[63px] font-bold text-primary uppercase">Some of our</h6>
                  <h6 className="text-[36px] lg:text-[48px] leading-[49px] font-neuwelt-bold text-primary uppercase">works</h6>
                  <p className="text-base lg:text-[32px] leading-[42px] text-[#77808B] lg:mt-3 font-neuwelt-ExtraLight">2023-2024</p>
                </div>
                <div className="hidden lg:block">
                  <article className="">
                    <div className="text-primary leading-[21px] font-bold uppercase pt-10">
                      <p>Discover the innovative solutions</p>
                      <p className="text-right">and creative projects that define <br /> who we are.</p>
                    </div>
                    <section className="mt-6 flex gap-12 items-center">
                      <p className="font-bold text-primary uppercase text-2xl leading-[31px]">View works</p>
                      <button className="bg-primary w-[49px] h-[49px] rounded-full cursor-pointer flex justify-center items-center">
                        <ArrowIcon />
                      </button>
                    </section>
                  </article>
                </div>
              </section>
              
              <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6 lg:mt-12 w-full">
                {works.map((work) => (
                  <article
                    key={work.id}
                    className="bg-[#edf8ff] rounded-[20px] p-6 transition-all duration-300 h-[450px] relative hover:shadow-2xl hover:scale-[1.02] group cursor-pointer"
                    onClick={() => handleWorkClick(work.id)}
                  >
                    <div
                      className="w-full h-[55%] rounded-[20px] overflow-hidden transition-all duration-300 group-hover:h-[60%] mb-4"
                      style={{
                        backgroundImage: `url(${work.image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat'
                      }}
                    ></div>
                    <a className="flex items-center mb-4 cursor-pointer justify-end absolute top-4 right-4" href={work.link}>
                      <button className="flex justify-center items-center bg-primary rounded-full w-[40px] h-[40px] group-hover:bg-[#208CCC] transition-colors duration-300">
                        <ArrowIcon className="w-5 h-5" />
                      </button>
                    </a>
                    <p className="text-primary font-neuwelt-bold text-[32px] leading-8 mb-2">{work.title}</p>
                    <p className="text-primary mb-6 leading-5 font-neuwelt-ExtraLight">
                      {work.description}
                    </p>
                    <p className="absolute bottom-6 right-6 text-primary font-neuwelt-medium">{work.category}</p>
                  </article>
                ))}
              </section>
            </article>

            <section 
              className="cto-section"
              style={{
                backgroundImage: `linear-gradient(rgba(251, 251, 251, 0.95), rgba(251, 251, 251, 0.98)), url(/main-BgSIEsYw.jpg)`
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
                      <div key={index} className="team-member-card">
                        <div className="member-image">
                          <img src={member.image} alt={member.name} loading="lazy" />
                        </div>
                        <div className="member-info">
                          <h3>{member.name}</h3>
                          <p className="member-position">{member.position}</p>
                          <div className="member-social">
                            <a href="mailto:" target="_blank" rel="noopener noreferrer">
                              <svg width="26" height="27" viewBox="0 0 26 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect y="0.5" width="26" height="26" rx="13" fill="#15467B"/>
                                <path d="M5.91699 9L10.8137 11.9377C12.619 13.0208 13.3817 13.0208 15.187 11.9377L20.0837 9" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
                                <path d="M5.92816 14.6067C5.97447 16.9059 5.99762 18.0554 6.79884 18.9071C7.60005 19.7586 8.71514 19.7882 10.9453 19.8476C12.3198 19.8842 13.6808 19.8842 15.0553 19.8476C17.2855 19.7882 18.4006 19.7586 19.2019 18.9071C20.0031 18.0554 20.0262 16.9059 20.0725 14.6067C20.0874 13.8674 20.0874 13.1326 20.0725 12.3933C20.0262 10.0941 20.0031 8.94457 19.2019 8.093C18.4006 7.24142 17.2855 7.21176 15.0553 7.15243C13.6808 7.11586 12.3198 7.11586 10.9453 7.15242C8.71514 7.21175 7.60005 7.24141 6.79883 8.09299C5.99761 8.94456 5.97447 10.0941 5.92816 12.3933C5.91327 13.1326 5.91327 13.8674 5.92816 14.6067Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
                              </svg>
                            </a>
                            <span className="divider"></span>
                            <span>Linkedin</span>
                            <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
                              <svg width="22" height="23" viewBox="0 0 22 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect x="1" y="2" width="20" height="19" rx="9.5" fill="#15467B"/>
                                <path d="M14.5359 7.9641L7.46484 15.0352" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                <path d="M14.5357 12.3842C14.5357 12.3842 15.1179 8.54715 14.5356 7.96484C13.9533 7.38254 10.1162 7.96484 10.1162 7.96484" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                              </svg>
                            </a>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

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

            <section className="cta-section">
              <div className="container">
                <div className="cta-content">
                  <div className="cta-buttons">
                  </div>
                </div>
              </div>
            </section>
        
            <section 
              className="partners-section"
              style={{
                backgroundImage: `linear-gradient(rgba(21, 70, 123, 0.9), rgba(21, 70, 123, 0.95)), url(/drogaa.jpg)`
              }}
            >
              <div className="container">
                <div className="partners-header">
                  <h4>Our Partners</h4>
                  <p className="partners-subtitle">
                    Together, we create impactful solutions that drive innovation and success.
                  </p>
                </div>
                
                <section className="carousel mt-5">
                  <div className="carousel-track gap-x-4 md:gap-x-20">
                    {marqueeImages.map((image, index) => (
                      <img 
                        key={index}
                        src={image} 
                        alt={`carousel image ${index + 1}`}
                        className="h-16 max-w-full mt-1"
                      />
                    ))}
                  </div>
                </section>
              </div>
            </section>

            {showScrollTop && (
              <button
                onClick={scrollToTop}
                className="scroll-to-top"
                aria-label="Scroll to top"
              >
                <svg 
                  width="24" 
                  height="24" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="white" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <path d="M18 15l-6-6-6 6"/>
                </svg>
              </button>
            )}

            {showScrollDown && (
              <button
                onClick={scrollToBottom}
                className="scroll-to-bottom"
                aria-label="Scroll to bottom"
              >
                <svg 
                  width="24" 
                  height="24" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="white" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <path d="M6 9l6 6 6-6"/>
                </svg>
              </button>
            )}
        
            <article className="py-20 px-4 media-section bg-white">
              <div className="container mx-auto">
                <main className="mb-12">
                  <h1 className="text-4xl lg:text-5xl uppercase font-neuwelt-bold text-primary mb-4">
                    Media
                  </h1>
                  <p className="text-lg lg:text-xl font-neuwelt-light text-[#4A4B4D]">
                    Behind the Vision, some of our social media posts
                  </p>
                </main>

                <article className="flex flex-col lg:flex-row lg:items-center gap-6 justify-center">
                  <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full lg:w-[95%] p-2">
                    {mediaPosts.map((post) => (
                      <div key={post.id} className="flex flex-col bg-white text-surface shadow-secondary-1 dark:bg-surface-dark rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                        <a href={post.link} target="_blank" rel="noopener noreferrer">
                          <div className="relative h-[250px] w-full overflow-hidden">
                            <img 
                              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" 
                              src={post.image} 
                              alt={post.category}
                            />
                          </div>
                        </a>
                        
                        <div className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <span className="bg-primary text-white text-sm font-medium px-4 py-1 rounded-full">
                              {post.category}
                            </span>
                          </div>
                          
                          <h3 className="text-lg font-neuwelt-bold text-primary mb-3 line-clamp-3">
                            {post.title}
                          </h3>
                          
                          <a 
                            href={post.link} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center text-primary font-medium hover:text-[#208CCC] transition-colors duration-300"
                          >
                            View Post
                            <svg 
                              width="20" 
                              height="20" 
                              viewBox="0 0 24 24" 
                              fill="none" 
                              className="ml-2"
                            >
                              <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </a>
                        </div>
                      </div>
                    ))}
                  </section>
                </article>

                <div className="flex flex-row items-center justify-center mt-12 gap-4">
                  <button className="text-primary text-xl flex flex-row-reverse items-center font-neuwelt-medium gap-5 hover:bg-primary-dark transition-colors duration-300">
                    <div className="w-10 h-10">
                      <MediaArrowIcon />
                    </div>
                    Load More
                  </button>
                </div>
              </div>
            </article>
          </>
        );
    }
  };
  
  return (
    <div className="home-page">
      {renderPage()}
    </div>
  );
};

export default Home;