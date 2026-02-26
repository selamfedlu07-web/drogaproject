import React from 'react';

const SoftwareDevelopmentPage = ({ onNavigate }) => {
  return (
    <div className="software-development-page">
    
      <div className="hidden lg:block h-screen"></div>
      
     
      <article 
        id="Hero-section" 
        className="product_heo h-screen lg:h-[90%] w-full lg:absolute top-0 flex flex-col text-center justify-center items-center px-[5%] lg:px-0"
      >
        <div className="spline-background">
          <img 
            src="../../../assets/images/Rocketplace.svg" 
            alt="3D Placeholder" 
            className="object-cover w-full" 
          />
        </div>
        
        <h1 className="lg:mr-0 mr-24 text-[48px] lg:text-[100px] leading-[50px] lg:leading-[130px] font-neuwelt-bold uppercase text-white items-start flex flex-col lg:flex-row gap-1 lg:gap-5">
          <span className="text-[#208CCC]"></span> 
          Software Development
        </h1>
        
        <p className="items-start lg:w-2/3 text-white text-xl mt-1 leading-[20px] font-neuwelt-ExtraLight text-left lg:text-center">
          We deliver robust, scalable, and innovative software solutions tailored to your business needs. Our team ensures high performance, security, and seamless integration to drive efficiency and growth
        </p>
        
      
      </article>


      <article className="flex flex-col items-start w-full mb-5">
        <section className="leading-[50px] lg:leading-[0px] ml-8 lg:ml-16 mb-8">
          <h2 className="text-[36px] lg:text-[48px] font-neuwelt-bold text-primary uppercase">
            OUR WORKS
          </h2>
        </section>
        
        <div className="w-full px-4 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
     
            <div className="rounded-2xl overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl">
              <div className="relative w-full h-[250px] md:h-[300px] group">
                <div className="relative w-full h-full">
                  <img 
                    src="https://admin.drogaconsulting.com/storage/29/01K715C2ZXD87F46KJCK2816BB.svg" 
                    className="w-full h-full object-cover transition-opacity duration-500" 
                    alt="CMS Project"
                  />
                  <div 
                    className="absolute inset-0 bg-gradient-to-t from-blue-700/60 via-blue-500/30 to-blue-300/10 pointer-events-none" 
                    style={{ 
                      background: 'linear-gradient(to top, rgba(29, 78, 216, 0.6) 0%, rgba(59, 130, 246, 0.3) 50%, rgba(147, 197, 253, 0.1) 100%)' 
                    }}
                  ></div>
                </div>
              </div>
              <div className="p-5 text-left">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-neuwelt-bold text-primary uppercase">CMS</h3>
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full capitalize">product</span>
                </div>
                <p className="text-sm text-primary font-neuwelt-ExtraLight mt-2 leading-relaxed">
                  Our Complaint Management System (CMS) is a powerful tool designed to streamline customer support and issue resolution.
                </p>
              </div>
            </div>

          
            <div className="rounded-2xl overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl">
              <div className="relative w-full h-[250px] md:h-[300px] group">
                <div className="relative w-full h-full">
                  <img 
                    src="https://admin.drogaconsulting.com/storage/30/01K715D3RCHQ6Y6KDFB1CF59EA.svg" 
                    className="w-full h-full object-cover transition-opacity duration-500" 
                    alt="MAYA Project"
                  />
                  <div 
                    className="absolute inset-0 bg-gradient-to-t from-blue-700/60 via-blue-500/30 to-blue-300/10 pointer-events-none" 
                    style={{ 
                      background: 'linear-gradient(to top, rgba(29, 78, 216, 0.6) 0%, rgba(59, 130, 246, 0.3) 50%, rgba(147, 197, 253, 0.1) 100%)' 
                    }}
                  ></div>
                </div>
              </div>
              <div className="p-5 text-left">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-neuwelt-bold text-primary uppercase">MAYA</h3>
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full capitalize">product</span>
                </div>
                <p className="text-sm text-primary font-neuwelt-ExtraLight mt-2 leading-relaxed">
                  Maya is an advanced radiology reader tool that leverages cutting-edge technology to assist radiologists in interpreting medical images with greater precision and speed.
                </p>
              </div>
            </div>

         
            <div className="rounded-2xl overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl">
              <div className="relative w-full h-[250px] md:h-[300px] group">
                <div className="relative w-full h-full">
                  <img 
                    src="https://admin.drogaconsulting.com/storage/31/01K715EH2RKD0X2WC415GB6M1T.svg" 
                    className="w-full h-full object-cover transition-opacity duration-500" 
                    alt="CMS Project 2"
                  />
                  <div 
                    className="absolute inset-0 bg-gradient-to-t from-blue-700/60 via-blue-500/30 to-blue-300/10 pointer-events-none" 
                    style={{ 
                      background: 'linear-gradient(to top, rgba(29, 78, 216, 0.6) 0%, rgba(59, 130, 246, 0.3) 50%, rgba(147, 197, 253, 0.1) 100%)' 
                    }}
                  ></div>
                </div>
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
                  <button className="w-2 h-2 rounded-full transition-all bg-white w-6" aria-label="Go to image 1"></button>
                  <button className="w-2 h-2 rounded-full transition-all bg-white/50 hover:bg-white/75" aria-label="Go to image 2"></button>
                </div>
              </div>
              <div className="p-5 text-left">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-neuwelt-bold text-primary uppercase">CMS</h3>
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full capitalize">project</span>
                </div>
                <p className="text-sm text-primary font-neuwelt-ExtraLight mt-2 leading-relaxed">
                  Our Complaint Management System (CMS) is a powerful tool designed to streamline customer support and issue resolution.
                </p>
              </div>
            </div>

          
            <div className="rounded-2xl overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl">
              <div className="relative w-full h-[250px] md:h-[300px] group">
                <div className="relative w-full h-full">
                  <img 
                    src="https://admin.drogaconsulting.com/storage/33/01K715GGSZ34BMD8FSM7HHNEP7.png" 
                    className="w-full h-full object-cover transition-opacity duration-500" 
                    alt="PMS Project"
                  />
                  <div 
                    className="absolute inset-0 bg-gradient-to-t from-blue-700/60 via-blue-500/30 to-blue-300/10 pointer-events-none" 
                    style={{ 
                      background: 'linear-gradient(to top, rgba(29, 78, 216, 0.6) 0%, rgba(59, 130, 246, 0.3) 50%, rgba(147, 197, 253, 0.1) 100%)' 
                    }}
                  ></div>
                </div>
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
                  <button className="w-2 h-2 rounded-full transition-all bg-white w-6" aria-label="Go to image 1"></button>
                  <button className="w-2 h-2 rounded-full transition-all bg-white/50 hover:bg-white/75" aria-label="Go to image 2"></button>
                </div>
              </div>
              <div className="p-5 text-left">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-neuwelt-bold text-primary uppercase">PMS</h3>
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full capitalize">project</span>
                </div>
                <p className="text-sm text-primary font-neuwelt-ExtraLight mt-2 leading-relaxed">
                  Our Product Management System (PMS) is designed to optimize the entire product lifecycle, from development to delivery.
                </p>
              </div>
            </div>

          </div>
        </div>
      </article>
      
    </div> 
  );
};

export default SoftwareDevelopmentPage;