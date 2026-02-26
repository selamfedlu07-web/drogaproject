import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="Contact-section" className="contact-section">
 
      <div 
        className="contact-hero-section"
        style={{
          backgroundImage: "url('/ccoo.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      ></div>

      
      <article className="font-neuwelt-bold hidden lg:flex px-[5%] gap-12 text-primary py-8 mb-8 justify-center lg:-mt-24">
        <section className="max-w-[1100px] w-full flex items-center justify-between text-2xl leading-8 font-bold uppercase">
       
          <p className="flex-1 text-center relative">
            Consult
            <div className="absolute top-1/2 right-0 h-[2px] w-[calc(100%-20px)] bg-primary transform -translate-y-1/2"></div>
          </p>
          
    
          <div className="w-[20px] h-[20px] rounded-full bg-primary mx-4"></div>
       
          <p className="flex-1 text-center relative">
            Create
            <div className="absolute top-1/2 left-0 h-[2px] w-[calc(100%-20px)] bg-primary transform -translate-y-1/2"></div>
            <div className="absolute top-1/2 right-0 h-[2px] w-[calc(100%-20px)] bg-primary transform -translate-y-1/2"></div>
          </p>
          
          
          <div className="w-[20px] h-[20px] rounded-full bg-primary mx-4"></div>
          
          <p className="flex-1 text-center relative">
            Conquer
            <div className="absolute top-1/2 left-0 h-[2px] w-[calc(100%-20px)] bg-primary transform -translate-y-1/2"></div>
          </p>
        </section>
      </article>

     
      <article 
        className="bg-primary w-full px-[5%] py-20 lg:py-0 relative min-h-[500px]"
        style={{
          backgroundRepeat: 'no-repeat',
          backgroundImage: 'url("/assets/contact1-CEp7OlSz.svg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center center'
        }}
      >
       
      </article>
    </section>
  );
};

export default Contact;