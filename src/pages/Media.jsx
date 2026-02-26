import React from 'react';
import './Media.css';

const Media = () => {
  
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
      link:" https://www.linkedin.com/posts/droga-consulting_drogaconsulting-erp-businessgrowth-activity-7375059556525293568-1rc5?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAD-HHhMBYrnFyOXetELRzl-1VruN6MqLVEw"
     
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
      link:"https://www.linkedin.com/posts/droga-consulting_drogaconsulting-consultcreateconquer-businessgrowth-activity-7379405476423319553-N86n?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD-HHhMBYrnFyOXetELRzl-1VruN6MqLVEw"
    }
  ];

  
  const ArrowIcon = () => (
    <svg width="70" height="69" viewBox="0 0 70 69" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="10.5" y="10" width="49" height="49" rx="24.5" fill="#15467B"/>
      <path d="M40.1272 28.8429L28.8135 40.1566" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M40.1278 35.914C40.1278 35.914 41.0594 29.7747 40.1277 28.843C39.196 27.9113 33.0566 28.843 33.0566 28.843" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );

  const LocationIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C15.87 2 19 5.13 19 9C19 14.25 12 22 12 22C12 22 5 14.25 5 9C5 5.13 8.13 2 12 2ZM7 9C7 11.85 9.92 16.21 12 18.88C14.12 16.19 17 11.88 17 9C17 6.24 14.76 4 12 4C9.24 4 7 6.24 7 9ZM12 11.5C10.6193 11.5 9.5 10.3807 9.5 9C9.5 7.61929 10.6193 6.5 12 6.5C13.3807 6.5 14.5 7.61929 14.5 9C14.5 10.3807 13.3807 11.5 12 11.5Z" fill="white"/>
    </svg>
  );

  const EmailIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fillRule="evenodd" clipRule="evenodd" d="M22 6C22 4.9 21.1 4 20 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6ZM20 6L12 11L4 6H20ZM20 18H4V8L12 13L20 8V18Z" fill="white"/>
    </svg>
  );

  const PhoneIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fillRule="evenodd" clipRule="evenodd" d="M6.54 5C6.6 5.89 6.75 6.76 6.99 7.59L5.79 8.79C5.38 7.59 5.12 6.32 5.03 5H6.54ZM16.4 17.02C17.25 17.26 18.12 17.41 19 17.47V18.96C17.68 18.87 16.41 18.61 15.2 18.21L16.4 17.02ZM7.5 3H4C3.45 3 3 3.45 3 4C3 13.39 10.61 21 20 21C20.55 21 21 20.55 21 20V16.51C21 15.96 20.55 15.51 20 15.51C18.76 15.51 17.55 15.31 16.43 14.94C16.33 14.9 16.22 14.89 16.12 14.89C15.86 14.89 15.61 14.99 15.41 15.18L13.21 17.38C10.38 15.93 8.06 13.62 6.62 10.79L8.82 8.59C9.1 8.31 9.18 7.92 9.07 7.57C8.7 6.45 8.5 5.25 8.5 4C8.5 3.45 8.05 3 7.5 3Z" fill="white"/>
    </svg>
  );

  const FacebookIcon = () => (
    <svg width="35" height="35" viewBox="0 0 35 35" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3.56543 17.5348C3.56543 11.1482 3.56543 7.95493 5.54948 5.97086C7.53354 3.98682 10.7268 3.98682 17.1134 3.98682C23.4999 3.98682 26.6932 3.98682 28.6773 5.97086C30.6613 7.95493 30.6613 11.1482 30.6613 17.5348C30.6613 23.9213 30.6613 27.1146 28.6773 29.0987C26.6932 31.0827 23.4999 31.0827 17.1134 31.0827C10.7268 31.0827 7.53354 31.0827 5.54948 29.0987C3.56543 27.1146 3.56543 23.9213 3.56543 17.5348Z" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M22.8177 11.8677H19.9393C18.4507 11.8677 17.2408 13.0686 17.2298 14.5572L17.1082 30.978M12.835 20.3891H22.3423" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );

  const TwitterIcon = () => (
    <svg width="31" height="31" viewBox="0 0 31 31" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1.12656" y="1.01319" width="28.2" height="28.2" rx="7.1" stroke="white" strokeWidth="1.8"/>
      <path d="M20.4297 6.98898H23.1875L17.1641 13.8718L24.25 23.239H18.7031L14.3555 17.5593L9.38672 23.239H6.625L13.0664 15.8757L6.27344 6.98898H11.9609L15.8867 12.1804L20.4297 6.98898ZM19.4609 21.5905H20.9883L11.1289 8.55148H9.48828L19.4609 21.5905Z" fill="white"/>
    </svg>
  );

  const LinkedinIcon = () => (
    <svg width="36" height="34" viewBox="0 0 36 34" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10.8374 14.2368V23.9076" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M16.5425 18.3814V23.9076M16.5425 18.3814C16.5425 16.0924 18.4579 14.2368 20.8208 14.2368C23.1837 14.2368 25.0991 16.0924 25.0991 18.3814V23.9076M16.5425 18.3814V14.2368" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M10.8503 10.0923H10.8364" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M4.42041 17.0001C4.42041 10.8131 4.42041 7.71959 6.40446 5.79753C8.38852 3.87549 11.5818 3.87549 17.9684 3.87549C24.3549 3.87549 27.5482 3.87549 29.5323 5.79753C31.5163 7.71959 31.5163 10.8131 31.5163 17.0001C31.5163 23.187 31.5163 26.2805 29.5323 28.2027C27.5482 30.1246 24.3549 30.1246 17.9684 30.1246C11.5818 30.1246 8.38852 30.1246 6.40446 28.2027C4.42041 26.2805 4.42041 23.187 4.42041 17.0001Z" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
    </svg>
  );

  const ScrollUpIcon = () => (
    <svg width="47" height="170" viewBox="0 0 47 170" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M23.5 0L0 170H47L23.5 0Z" fill="#4A90E2"/>
    </svg>
  );

  return (
    <div className="media-page">
      
      <article className="relative">
        <div className="hidden lg:block h-screen"></div>
        
        <article id="Hero-section" className="h-screen lg:h-[90%] w-full lg:absolute top-0 flex flex-col text-center justify-center items-center px-[5%] lg:px-0">
          <div className="spline-background">
            <div style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
              <canvas width="711" height="646" style={{ display: 'block', width: '100%', height: '100%', cursor: 'none' }}></canvas>
            </div>
          </div>
          
          <h1 className="text-[38px] lg:text-[90px] leading-[50px] lg:leading-[90px] font-bold uppercase mt-20">
            <span className="text-white flex flex-col items-center justify-center">Our Work</span>
          </h1>
          
          
        </article>
      </article>

      
      <article className="py-20 lg:py-0 flex flex-col items-start mb-10">
        <main className="text-primary lg:w-2/3 md:mx-28 lg:mx-10 font-semibold items-start">
          <h1 className="font-extrabold text-5xl uppercase">Media</h1>
          <p className="text-sm mt-5 font-medium">
            Behind the Vision, some of our <br /> social media posts
          </p>
        </main>

        <article className="flex flex-col lg:flex-row lg:items-center gap-6 mt-10 justify-center">
          <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-16 w-full lg:w-[95%] p-2">
            {mediaPosts.map((post) => (
              <div key={post.id} className="flex flex-col bg-white text-surface shadow-secondary-1 dark:bg-surface-dark rounded-lg overflow-hidden">
                <a href={post.link} target="_blank" rel="noopener noreferrer">
                  <div className="relative h-[250px] w-full" style={{ paddingBottom: '100%' }}>
                    <img 
                      className="absolute inset-0 w-full h-full object-cover rounded-2xl" 
                      src={post.image} 
                      alt={post.category}
                    />
                  </div>
                </a>
                
                <div className="mt-2">
                  <div className="flex items-center justify-between space-x-2 text-white">
                    <p className="font-semibold rounded-lg bg-primary p- pl-6 pr-6"></p>
                  </div>
                  
                  <div className="mt-2">
                    <div className="flex items-center justify-between space-x-2 text-white">
                      <p className="font-medium rounded-lg bg-primary p-0 px-6">
                        <span className="mr-2">{post.category}</span>
                      </p>
                    </div>
                    
                    <h2 className="text-gray-600 mt-3 text-sm">
                      {post.title}
                    </h2>
                  </div>
                </div>
              </div>
            ))}
          </section>
        </article>

        <div className="flex flex-row items-center justify-center mt-6 gap-4 ml-auto pr-5">
          <button className="text-primary text-xl flex flex-row-reverse items-center mt-5 font-neuwelt-medium gap-5 hover:bg-primary-dark">
            <div className="w-10 h-10">
              <ArrowIcon />
            </div>
            Load More
          </button>
        </div>
      </article>

     
     </div>
  );
};

export default Media;