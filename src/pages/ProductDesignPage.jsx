import React from 'react';

const ProductDesignPage = () => {
  return (
    <>
      {/* Hidden spacer for desktop */}
      <div className="hidden lg:block h-screen"></div>
      
      {/* Hero Section */}
      <article id="Hero-section" className="product_heo h-screen lg:h-[90%] w-full lg:absolute top-0 flex flex-col text-center justify-center items-center px-[5%] lg:px-0">
        <div className="spline-background">
          <div style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
            <canvas width="809" height="646" style={{ display: 'block', width: '100%', height: '100%' }}></canvas>
          </div>
        </div>
        <h1 className="lg:mr-0 mr-24 text-[48px] lg:text-[100px] leading-[50px] lg:leading-[130px] font-neuwelt-bold uppercase text-white items-start flex flex-col lg:flex-row gap-1 lg:gap-5">
          <span className="text-[#208CCC]"></span> Product Design
        </h1>
        <p className="items-start lg:w-2/3 text-white text-xl mt-1 leading-[20px] font-neuwelt-ExtraLight text-left lg:text-center">
          We craft user-centric designs that blend aesthetics and functionality, ensuring seamless experiences across digital platforms. From concept to execution, our designs are tailored to meet your business goals and delight your users.
        </p>
        <button>
          <img src="/assets/Scroll_new-6GA89hrm.svg" alt="arrow" className="h-[76px] w-[280px] absolute right-[0.1%] bottom-0" />
        </button>
      </article>

      {/* Our Works Section */}
      <article className="flex flex-col items-start w-full mb-5">
        <section className="leading-[50px] lg:leading-[0px] ml-8 lg:ml-16 mb-8">
          <h2 className="text-[36px] lg:text-[48px] font-neuwelt-bold text-primary uppercase">OUR WORKS</h2>
        </section>
        
        <div className="w-full px-4 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* CMS Project */}
            <div className="rounded-2xl overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl">
              <div className="relative w-full h-[250px] md:h-[300px] group">
                <div className="relative w-full h-full">
                  <img 
                    src="https://admin.drogaconsulting.com/storage/20/01K6WPT2ZG3G22ZX4J7PZWZD04.png" 
                    className="w-full h-full object-cover transition-opacity duration-500"
                    alt="CMS Project"
                  />
                  <div 
                    className="absolute inset-0 pointer-events-none"
                    style={{ 
                      background: 'linear-gradient(to top, rgba(29, 78, 216, 0.6) 0%, rgba(59, 130, 246, 0.3) 50%, rgba(147, 197, 253, 0.1) 100%)'
                    }}
                  ></div>
                </div>
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
                  <button className="w-6 h-2 rounded-full transition-all bg-white" aria-label="Go to image 1"></button>
                  <button className="w-2 h-2 rounded-full transition-all bg-white/50 hover:bg-white/75" aria-label="Go to image 2"></button>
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

            {/* MAYA Product */}
            <div className="rounded-2xl overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl">
              <div className="relative w-full h-[250px] md:h-[300px] group">
                <div className="relative w-full h-full">
                  <img 
                    src="https://admin.drogaconsulting.com/storage/24/01K6YJYW7PAZENC6W32V4XJ9HS.png" 
                    className="w-full h-full object-cover transition-opacity duration-500"
                    alt="MAYA Product"
                  />
                  <div 
                    className="absolute inset-0 pointer-events-none"
                    style={{ 
                      background: 'linear-gradient(to top, rgba(29, 78, 216, 0.6) 0%, rgba(59, 130, 246, 0.3) 50%, rgba(147, 197, 253, 0.1) 100%)'
                    }}
                  ></div>
                </div>
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
                  <button className="w-6 h-2 rounded-full transition-all bg-white" aria-label="Go to image 1"></button>
                  <button className="w-2 h-2 rounded-full transition-all bg-white/50 hover:bg-white/75" aria-label="Go to image 2"></button>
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

            {/* EMA Coffee */}
            <div className="rounded-2xl overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl">
              <div className="relative w-full h-[250px] md:h-[300px] group">
                <div className="relative w-full h-full">
                  <img 
                    src="https://admin.drogaconsulting.com/storage/22/01K6WQ3FZW2JBNJHJF71FYRYRR.png" 
                    className="w-full h-full object-cover transition-opacity duration-500"
                    alt="EMA Coffee"
                  />
                  <div 
                    className="absolute inset-0 pointer-events-none"
                    style={{ 
                      background: 'linear-gradient(to top, rgba(29, 78, 216, 0.6) 0%, rgba(59, 130, 246, 0.3) 50%, rgba(147, 197, 253, 0.1) 100%)'
                    }}
                  ></div>
                </div>
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
                  <button className="w-6 h-2 rounded-full transition-all bg-white" aria-label="Go to image 1"></button>
                  <button className="w-2 h-2 rounded-full transition-all bg-white/50 hover:bg-white/75" aria-label="Go to image 2"></button>
                </div>
              </div>
              <div className="p-5 text-left">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-neuwelt-bold text-primary uppercase">EMA Coffee</h3>
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full capitalize">project</span>
                </div>
                <p className="text-sm text-primary font-neuwelt-ExtraLight mt-2 leading-relaxed">
                  The objective was to develop a visual identity that reflects the cozy, vibrant, and community-oriented atmosphere of the coffee shop, while maintaining a strong connection to the parent brand, EMA.
                </p>
                <a href="majklsdjlaks" target="_blank" rel="noopener noreferrer" className="inline-block mt-3 text-blue-600 hover:text-blue-800 text-sm font-neuwelt-medium">
                  View Project →
                </a>
              </div>
            </div>

            {/* MAYA Project */}
            <div className="rounded-2xl overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl">
              <div className="relative w-full h-[250px] md:h-[300px] group">
                <div className="relative w-full h-full">
                  <img 
                    src="https://admin.drogaconsulting.com/storage/28/01K6YK1XBQGEF6H5RTWP3148TZ.svg" 
                    className="w-full h-full object-cover transition-opacity duration-500"
                    alt="MAYA Project"
                  />
                  <div 
                    className="absolute inset-0 pointer-events-none"
                    style={{ 
                      background: 'linear-gradient(to top, rgba(29, 78, 216, 0.6) 0%, rgba(59, 130, 246, 0.3) 50%, rgba(147, 197, 253, 0.1) 100%)'
                    }}
                  ></div>
                </div>
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
                  <button className="w-2 h-2 rounded-full transition-all bg-white/50 hover:bg-white/75" aria-label="Go to image 1"></button>
                  <button className="w-2 h-2 rounded-full transition-all bg-white/50 hover:bg-white/75" aria-label="Go to image 2"></button>
                  <button className="w-6 h-2 rounded-full transition-all bg-white" aria-label="Go to image 3"></button>
                </div>
              </div>
              <div className="p-5 text-left">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-neuwelt-bold text-primary uppercase">MAYA</h3>
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full capitalize">project</span>
                </div>
                <p className="text-sm text-primary font-neuwelt-ExtraLight mt-2 leading-relaxed">
                  Maya is an advanced radiology reader tool that leverages cutting-edge technology to assist radiologists in interpreting medical images with greater precision and speed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>

      
    </>
  );
};

export default ProductDesignPage;