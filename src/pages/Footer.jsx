import React, { useState } from 'react';
import './Footer.css';

import { API_CONFIG } from '../config'; 
const Footer = () => {
  const [formData, setFormData] = useState({
    name: '',
    phonenumber: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);
    setSubmitStatus(null);
    setStatusMessage('');

    const API_URL = `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CONTACT}`;

    try {
      console.log('Sending to:', API_URL);
      console.log(' Sending data:', formData);

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: API_CONFIG.HEADERS,
        body: JSON.stringify({
          name: formData.name,
          phonenumber: formData.phonenumber,
          email: formData.email,
          subject: formData.subject,
          message: formData.message
        })
      });

      console.log(' Response status:', response.status);

      let data;
      try {
        data = await response.json();
        console.log(' Response data:', data);
      } catch (e) {
        console.log('No JSON response');
      }

      if (!response.ok) {
        throw new Error(data?.message || `Error ${response.status}`);
      }

      if (data && data.success) {
        setSubmitStatus('');
        setStatusMessage('');

        setFormData({
          name: '',
          phonenumber: '',
          email: '',
          subject: '',
          message: ''
        });
      } else {
        console.warn('Server response missing success flag:', data);
        setSubmitStatus('warning');
        setStatusMessage('Message received, but please check if it was saved properly.');
      }
    } catch (error) {
      console.error(' Error:', error);

      if (error.message.includes('500')) {
        setStatusMessage('Server error. Please try again later or contact support.');
      } else if (error.message.includes('404')) {
        setStatusMessage('Service temporarily unavailable. Please try again later.');
      } else if (error.message.includes('Failed to fetch')) {
        setStatusMessage('Network error. Please check your internet connection.');
      } else {
        setStatusMessage(error.message || 'Failed to send message. Please try again.');
      }

      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="lg:mb-7">
      <article
        id="Contact-section"
        className="bg-primary w-full flex flex-col lg:flex-row px-[5%] py-20 lg:py-0 relative"
        style={{
          backgroundRepeat: 'no-repeat',
          backgroundImage: 'url("/assets/contact1-CEp7OlSz.svg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          minHeight: '600px'
        }}
      >
        {/* Toast Notifications */}
        <section className="Toastify w-full absolute top-0 left-0 right-0 z-10">
          {submitStatus === 'success' && (
            <div className="bg-green-500 text-white p-4 rounded-lg mb-4 mx-4 animate-pulse">
              <div className="flex items-center">
                <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
                {statusMessage}
              </div>
            </div>
          )}
          {submitStatus === 'warning' && (
            <div className="bg-yellow-500 text-white p-4 rounded-lg mb-4 mx-4">
              <div className="flex items-center">
                <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                {statusMessage}
              </div>
            </div>
          )}
          {submitStatus === 'error' && (
            <div className="bg-red-500 text-white p-4 rounded-lg mb-4 mx-4">
              <div className="flex items-center">
                <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
                {statusMessage}
              </div>
            </div>
          )}
        </section>

        {/* Image Section - LEFT SIDE (LARGER) */}
        <section className="w-full lg:w-1/2 flex flex-col lg:flex-row justify-start items-center order-0 mt-8 lg:mt-0">
          <img
            src="/co.png"
            alt="contact"
            className="w-full lg:max-w-[800px] lg:h-auto object-contain"
            style={{
              maxHeight: '500px',
              width: '100%'
            }}
          />
        </section>

        {/* Form Section - RIGHT SIDE */}
        <section className="pt-8 pb-12 text-white lg:px-[5%] w-full lg:w-1/2 flex flex-col justify-center items-start order-1">
          <div className="flex flex-col w-full max-w-[500px]">
            <h6 className="font-neuwelt-bold uppercase text-[48px] lg:text-[54px] leading-[42px] lg:leading-[105px] text-left w-full">
              Contact Us
            </h6>
            <p className="text-[16px] font-neuwelt-light ml-0 mb-8">
              Have questions or need assistance? Reach out to us we're here to help!
            </p>

            <form onSubmit={handleSubmit} className="w-full">
              <section className="flex flex-col gap-y-6 w-full">
                {/* Name and Phone Row */}
                <div className="flex flex-col lg:flex-row gap-6 w-full">
                  <div className="w-full lg:w-1/2">
                    <input
                      name="name"
                      type="text"
                      placeholder="Your Name"
                      className="w-full pt-3 font-neuwelt-light pb-4 lg:px-0 bg-inherit border-b-2 text-lg placeholder:text-white border-gray-300 focus:outline-none focus:border-white transition-colors"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="w-full lg:w-1/2">
                    <input
                      name="phonenumber"
                      type="tel"
                      placeholder="Phone Number"
                      className="w-full pt-3 font-neuwelt-light pb-4 lg:px-0 bg-inherit border-b-2 text-lg placeholder:text-white border-gray-300 focus:outline-none focus:border-white transition-colors"
                      value={formData.phonenumber}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="w-full">
                  <input
                    name="email"
                    type="email"
                    placeholder="Email Address"
                    className="w-full pt-3 font-neuwelt-light pb-4 lg:px-0 bg-inherit border-b-2 text-lg placeholder:text-white border-gray-300 focus:outline-none focus:border-white transition-colors"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Subject */}
                <div className="w-full">
                  <input
                    name="subject"
                    type="text"
                    placeholder="Subject"
                    className="w-full pt-3 font-neuwelt-light pb-4 lg:px-0 bg-inherit border-b-2 text-lg placeholder:text-white border-gray-300 focus:outline-none focus:border-white transition-colors"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Message */}
                <div className="w-full">
                  <textarea
                    name="message"
                    placeholder="Message"
                    rows="3"
                    className="w-full pt-3 font-neuwelt-light pb-4 lg:px-0 bg-inherit border-b-2 text-lg placeholder:text-white border-gray-300 focus:outline-none focus:border-white transition-colors resize-none"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                {/* Submit Button */}
                <div className="mt-8">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`flex font-neuwelt-light items-center justify-center gap-8 lg:gap-12 bg-white text-center text-black rounded-[48px] text-xl w-[200px] lg:w-[280px] py-3 hover:opacity-90 disabled:opacity-50 transition-all ${
                      isSubmitting ? 'cursor-not-allowed' : 'hover:scale-105'
                    }`}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Sending...
                      </div>
                    ) : 'Submit'}
                  </button>
                </div>
              </section>
            </form>
          </div>
        </section>
      </article>

      {/* SIMPLE HR LINE - REPLACED THE WHITE-LINE DIV */}
      <hr className="footer-hr" style={{
      
      }} />

      {/* Footer Section */}
      <article
        id="Footer-section"
        className="bg-primary px-[5%] pt-12 pb-8 text-white w-full"
        style={{
          backgroundRepeat: 'no-repeat',
          backgroundImage: 'url("/assets/contact1-CEp7OlSz.svg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center center'
        }}
      >
        <article className="grid grid-cols-1 lg:grid-cols-4 items-start pb-24">
          {/* Logo and Description */}
          <section className="flex flex-col gap-4">
            <a href="/">
              <img
                src="/logo.svg"
                alt="logo"
                className="w-[133px] lg:w-[150px] h-[60px] lg:h-[55px]"
              />
            </a>
            <p className="leading-[22px] mt-6 pl-0 lg:pl-4 lg:pr-[10%] text-sm font-neuwelt-ExtraLight">
              At Droga Consulting, we believe that every challenge presents an opportunity for growth. Our mission is to empower organizations across Ethiopia and beyond by providing tailored, cutting-edge solutions that drive sustainable success.
            </p>
          </section>

          {/* Links */}
          <section className="flex flex-col gap-4 lg:pl-[15%] py-16 lg:py-0 capitlize font-bold">
            <h6 className="text-xl lg:text-base mb-6">Links</h6>
            <a className="mb-1 text-sm font-neuwelt-ExtraLight text-white hover:opacity-80 transition-opacity" href="/">Home</a>
            <a className="mb-1 text-sm font-neuwelt-ExtraLight text-white hover:opacity-80 transition-opacity" href="/about">About us</a>
            <a className="mb-1 text-sm font-neuwelt-ExtraLight text-white hover:opacity-80 transition-opacity" href="/branding">Service</a>
            <a className="mb-1 font-neuwelt-ExtraLight text-white hover:opacity-80 transition-opacity" href="/careers">Career</a>
            <a className="mb-1 text-sm font-neuwelt-ExtraLight text-white hover:opacity-80 transition-opacity" href="/media">Media</a>
            <a className="mb-1 text-sm font-neuwelt-ExtraLight text-white hover:opacity-80 transition-opacity" href="/contact">Contact us</a>
          </section>

          {/* Solutions */}
          <section className="flex flex-col gap-4 lg:pl-[15%] py-16 lg:py-0 capitlize font-bold">
            <h6 className="text-xl lg:text-base mb-6">Solutions</h6>
            <a className="mb-1 text-sm font-neuwelt-ExtraLight text-white hover:opacity-80 transition-opacity" href="/">ERP & Odoo</a>
            <a className="mb-1 text-sm font-neuwelt-ExtraLight text-white hover:opacity-80 transition-opacity" href="/about">Healthcare Tech</a>
            <a className="mb-1 text-sm font-neuwelt-ExtraLight text-white hover:opacity-80 transition-opacity" href="/branding">IT Support</a>
            <a className="mb-1 font-neuwelt-ExtraLight text-white hover:opacity-80 transition-opacity" href="/careers">Software Dev</a>
            <a className="mb-1 text-sm font-neuwelt-ExtraLight text-white hover:opacity-80 transition-opacity" href="/media">Digital & SEO</a>
            <a className="mb-1 text-sm font-neuwelt-ExtraLight text-white hover:opacity-80 transition-opacity" href="/contact">Stratagy & OKR</a>
          </section>

          {/* Contact Info */}
          <section className="flex flex-col gap-4 capitlize font-bold">
            <h4 className="lg:text-sm mb-6 font-neuwelt-ExtraLight">Contact Us Now</h4>

            {/* Location */}
            <div className="flex gap-4 items-start justify-start">
              <img
                src="data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M12%202C15.87%202%2019%205.13%2019%209C19%2014.25%2012%2022%2012%2022C12%2022%205%2014.25%205%209C5%205.13%208.13%202%2012%202ZM7%209C7%2011.85%209.92%2016.21%2012%2018.88C14.12%2016.19%2017%2011.88%2017%209C17%206.24%2014.76%204%2012%204C9.24%204%207%206.24%207%209ZM12%2011.5C10.6193%2011.5%209.5%2010.3807%209.5%209C9.5%207.61929%2010.6193%206.5%2012%206.5C13.3807%206.5%2014.5%207.61929%2014.5%209C14.5%2010.3807%2013.3807%2011.5%2012%2011.5Z'%20fill='white'/%3e%3c/svg%3e"
                alt="location"
                className="w-7 h-7"
              />
              <div className="text-sm font-neuwelt-ExtraLight">
                <p>Kirkos, Sub City, Afework Building</p>
                <p>Addis Ababa, Ethiopia</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-4 items-start justify-start mt-4 pl-1">
              <img
                src="data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M22%206C22%204.9%2021.1%204%2020%204H4C2.9%204%202%204.9%202%206V18C2%2019.1%202.9%2020%204%2020H20C21.1%2020%2022%2019.1%2022%2018V6ZM20%206L12%2011L4%206H20ZM20%2018H4V8L12%2013L20%208V18Z'%20fill='white'/%3e%3c/svg%3e"
                alt="email"
                className="w-6 h-6"
              />
              <div className="text-sm font-neuwelt-ExtraLight">
                <p>Info@drogaconsulting.com</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-4 items-start justify-start mt-6 pl-1">
              <img
                src="data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M6.54%205C6.6%205.89%206.75%206.76%206.99%207.59L5.79%208.79C5.38%207.59%205.12%206.32%205.03%205H6.54ZM16.4%2017.02C17.25%2017.26%2018.12%2017.41%2019%2017.47V18.96C17.68%2018.87%2016.41%2018.61%2015.2%2018.21L16.4%2017.02ZM7.5%203H4C3.45%203%203%203.45%203%204C3%2013.39%2010.61%2021%2020%2021C20.55%2021%2021%2020.55%2021%2020V16.51C21%2015.96%2020.55%2015.51%2020%2015.51C18.76%2015.51%2017.55%2015.31%2016.43%2014.94C16.33%2014.9%2016.22%2014.89%2016.12%2014.89C15.86%2014.89%2015.61%2014.99%2015.41%2015.18L13.21%2017.38C10.38%2015.93%208.06%2013.62%206.62%2010.79L8.82%208.59C9.1%208.31%209.18%207.92%209.07%207.57C8.7%206.45%208.5%205.25%208.5%204C8.5%203.45%208.05%203%207.5%203Z'%20fill='white'/%3e%3c/svg%3e"
                alt="phone"
                className="w-6 h-6"
              />
              <div className="text-sm font-neuwelt-ExtraLight">
                <p>+251 <span className="ml-2">969464697</span></p>
                <p>+251 <span className="ml-2">908048404</span></p>
              </div>
            </div>
          </section>

          {/* Social Media */}
          <section className="flex flex-col gap-4 lg:pl-[15%] mt-16 lg:mt-0 capitalize font-bold relative">
            <section className="flex flex-col items-center gap-4 lg:pl-[1%] mt-16 lg:mt-0 capitlize font-bold pt-44">
              <div className="flex flex-row gap-5 items-center">
                <h6 className="text-xl lg:text-base mb-6">SocialMedia</h6>
                <a href="https://www.linkedin.com/company/droga-consulting/" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                  <img
                    src="data:image/svg+xml,%3csvg%20width='36'%20height='34'%20viewBox='0%200%2036%2034'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M10.8374%2014.2368V23.9076'%20stroke='white'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M16.5425%2018.3814V23.9076M16.5425%2018.3814C16.5425%2016.0924%2018.4579%2014.2368%2020.8208%2014.2368C23.1837%2014.2368%2025.0991%2016.0924%2025.0991%2018.3814V23.9076M16.5425%2018.3814V14.2368'%20stroke='white'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M10.8503%2010.0923H10.8364'%20stroke='white'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M4.42041%2017.0001C4.42041%2010.8131%204.42041%207.71959%206.40446%205.79753C8.38852%203.87549%2011.5818%203.87549%2017.9684%203.87549C24.3549%203.87549%2027.5482%203.87549%2029.5323%205.79753C31.5163%207.71959%2031.5163%2010.8131%2031.5163%2017.0001C31.5163%2023.187%2031.5163%2026.2805%2029.5323%2028.2027C27.5482%2030.1246%2024.3549%2030.1246%2017.9684%2030.1246C11.5818%2030.1246%208.38852%2030.1246%206.40446%2028.2027C4.42041%2026.2805%204.42041%2023.187%204.42041%2017.0001Z'%20stroke='white'%20stroke-width='2'%20stroke-linejoin='round'/%3e%3c/svg%3e"
                    alt="Linkedin"
                    className="w-9"
                  />
                </a>
                <a href="https://web.facebook.com/profile.php?id=61562065492099" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                  <img
                    src="data:image/svg+xml,%3csvg%20width='35'%20height='35'%20viewBox='0%200%2035%2035'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M3.56543%2017.5348C3.56543%2011.1482%203.56543%207.95493%205.54948%205.97086C7.53354%203.98682%2010.7268%203.98682%2017.1134%203.98682C23.4999%203.98682%2026.6932%203.98682%2028.6773%205.97086C30.6613%207.95493%2030.6613%2011.1482%2030.6613%2017.5348C30.6613%2023.9213%2030.6613%2026.1146%2028.6773%2029.0987C26.6932%2031.0827%2023.4999%2031.0827%2017.1134%2031.0827C10.7268%2031.0827%207.53354%2031.0827%205.54948%2029.0987C3.56543%2027.1146%203.56543%2023.9213%203.56543%2017.5348Z'%20stroke='white'%20stroke-width='2'%20stroke-linejoin='round'/%3e%3cpath%20d='M22.8177%2011.8677H19.9393C18.4507%2011.8677%2017.2408%2013.0686%2017.2298%2014.5572L17.1082%2030.978M12.835%2020.3891H22.3423'%20stroke='white'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e"
                    alt="Facebook"
                    className="w-9"
                  />
                </a>
                <a href="https://x.com/DConsultin86290" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                  <img
                    src="data:image/svg+xml,%3csvg%20width='31'%20height='31'%20viewBox='0%200%2031%2031'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20x='1.12656'%20y='1.01319'%20width='28.2'%20height='28.2'%20rx='7.1'%20stroke='white'%20stroke-width='1.8'/%3e%3cpath%20d='M20.4297%206.98898H23.1875L17.1641%2013.8718L24.25%2023.239H18.7031L14.3555%2017.5593L9.38672%2023.239H6.625L13.0664%2015.8757L6.27344%206.98898H11.9609L15.8867%2012.1804L20.4297%206.98898ZM19.4609%2021.5905H20.9883L11.1289%208.55148H9.48828L19.4609%2021.5905Z'%20fill='white'/%3e%3c/svg%3e"
                    alt="Twitter"
                    className="w-8"
                  />
                </a>
              </div>
            </section>
          </section>
        </article>

        {/* SECOND SIMPLE HR LINE - REPLACED THE SECOND WHITE-LINE DIV */}
        <hr className="footer-hr" style={{
          border: 'none',
          height: '2px',
          backgroundColor: '#ffffff',
          margin: '40px 0',
          opacity: 0.8
        }} />

        <p className="font-neuwelt-light w-full text-[16px] text-center capitalize pt-12 border-t">
          Powered by Droga Consulting @ 2026
        </p>
      </article>
    </div>
  );
};

export default Footer;