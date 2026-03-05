import React, { useState } from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaArrowRight, FaFacebookF, FaInstagram, FaYoutube, FaTiktok, FaPaperPlane } from 'react-icons/fa';
import Magnet from '../components/Magnet';
import Reveal from '../components/Reveal';
import toast from 'react-hot-toast';

export default function Connect() {
  const [formStatus, setFormStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('sending');
    const form = e.target;
    
    try {
      const response = await fetch("https://formspree.io/f/xzdakqjy", {
        method: "POST",
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });
      if (response.ok) {
        setFormStatus('success');
        form.reset();
        // 2. Trigger the drop-down Glass Toast notification
        toast.success('Message sent successfully!'); 
      } else {
        setFormStatus('error');
        toast.error('Something went wrong. Please try again.');
      }
    } catch (error) {
      setFormStatus('error');
      toast.error('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="w-full min-h-screen pb-20">
      <section className="relative h-[80vh] w-full flex justify-center items-center overflow-hidden">
<<<<<<< HEAD
        <div className="absolute inset-0 bg-[url('/home.jpg')] bg-cover bg-center z-[-2]"></div>
=======
        <div className="absolute inset-0 bg-[url('home.jpg')] bg-cover bg-center z-[-2]"></div>
>>>>>>> 2bd5d4b0abfaa43cda14c616abe6f054b7aa4b72
        <div className="absolute inset-0 bg-black/70 z-[-1]"></div>
        <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-black to-transparent z-0 pointer-events-none"></div>

        <div className="text-center z-10 px-5 mt-16 animate-fadeUp">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-3 tracking-wide drop-shadow-xl text-white hover:scale-105 transition-transform duration-500 cursor-default">Get In Touch</h1>
          <p className="text-lg md:text-xl font-light text-gray-300 drop-shadow-lg">We would love to hear from you. Let's connect and grow together.</p>
        </div>
      </section>

      {/* Floating Contact Cards - Removed -mt-24 so they sit cleanly in the flow */}
      <section className="py-16 px-[5%] relative z-20 max-w-6xl mx-auto">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="ios-glass p-8 flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300 group">
              <div className="w-16 h-16 ios-icon-glass text-2xl text-orange-400 mb-5 group-hover:text-orange-300">
                <FaMapMarkerAlt className="relative z-10" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 relative z-10">Our Location</h3>
              <p className="text-gray-400 mb-6 flex-grow relative z-10">Light of the World Cathedral<br />Korle Gonno, Accra<br />Ghana</p>
              <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="text-orange-400 font-semibold flex items-center gap-2 hover:text-white transition-colors relative z-10">
                Get Directions <FaArrowRight />
              </a>
            </div>

            <div className="ios-glass p-8 flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300 group" style={{animationDelay: '0.1s'}}>
              <div className="w-16 h-16 ios-icon-glass text-2xl text-cyan-400 mb-5 group-hover:text-cyan-300">
                <FaPhoneAlt className="relative z-10" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 relative z-10">Call Us</h3>
              <p className="text-gray-400 mb-6 flex-grow relative z-10">We are available to pray with you and answer your questions.</p>
              <a href="tel:+233000000000" className="text-cyan-400 font-semibold flex items-center gap-2 hover:text-white transition-colors relative z-10">
                +233 (0) 000 000 000
              </a>
            </div>

            <div className="ios-glass p-8 flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300 group" style={{animationDelay: '0.2s'}}>
              <div className="w-16 h-16 ios-icon-glass text-2xl text-pink-400 mb-5 group-hover:text-pink-300">
                <FaEnvelope className="relative z-10" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 relative z-10">Email Us</h3>
              <p className="text-gray-400 mb-6 flex-grow relative z-10">Send us your prayer requests, testimonies, or general inquiries.</p>
              <a href="mailto:hello@freshfire.com" className="text-pink-400 font-semibold flex items-center gap-2 hover:text-white transition-colors relative z-10">
                hello@freshfire.com
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="py-16 px-[5%] max-w-6xl mx-auto relative">
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[50%] h-[80%] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none z-0"></div>

        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-16 relative z-10 items-center">
            
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 hover:scale-105 transition-transform duration-500 cursor-default origin-left">Send a Message</h2>
              <hr className="w-16 h-1 border-none rounded bg-gradient-to-r from-purple-500 to-purple-800 mb-8" />
              <div className="space-y-4 text-gray-300 text-lg leading-relaxed mb-10">
                <p>Whether you have a question about our services, need prayer, or want to share a testimony of what God has done in your life, we are here for you.</p>
              </div>
              
              <div>
                <h4 className="text-white font-semibold mb-4 text-lg">Follow Us Online</h4>
                <div className="flex gap-4">
                  <Magnet><a href="#" className="w-12 h-12 ios-icon-glass text-white"><FaFacebookF className="relative z-10"/></a></Magnet>
                  <Magnet><a href="#" className="w-12 h-12 ios-icon-glass text-white"><FaInstagram className="relative z-10"/></a></Magnet>
                  <Magnet><a href="#" className="w-12 h-12 ios-icon-glass text-white"><FaYoutube className="relative z-10"/></a></Magnet>
                  <Magnet><a href="#" className="w-12 h-12 ios-icon-glass text-white"><FaTiktok className="relative z-10"/></a></Magnet>
                </div>
              </div>
            </div>

            <div className="ios-glass p-8 md:p-10">
              <div className="relative z-10">
                {formStatus === 'success' ? (
                  <div className="text-center py-10">
                    <div className="w-20 h-20 ios-icon-glass text-green-400 text-4xl mx-auto mb-6">
                      <FaPaperPlane className="relative z-10" />
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-4">Message Sent!</h3>
                    <p className="text-gray-300 mb-8">Thank you for reaching out. Our team will get back to you shortly.</p>
                    <Magnet>
                      <button onClick={() => setFormStatus('')} className="ios-btn">
                        Send Another
                      </button>
                    </Magnet>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                    <input type="text" name="name" placeholder="Full Name" required className="ios-input" />
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <input type="email" name="email" placeholder="Email Address" required className="ios-input" />
                      <input type="tel" name="phone" placeholder="Phone Number" className="ios-input" />
                    </div>

                    <select name="subject" required className="ios-input appearance-none cursor-pointer">
                      <option value="" disabled selected>Subject / Inquiry Type</option>
                      <option value="General" className="bg-[#1c1c1e] text-white">General Inquiry</option>
                      <option value="Prayer" className="bg-[#1c1c1e] text-white">Prayer Request</option>
                      <option value="Testimony" className="bg-[#1c1c1e] text-white">Share a Testimony</option>
                    </select>

                    <textarea name="message" placeholder="Type your message here..." required rows="5" className="ios-input resize-none"></textarea>
                    
                    <Magnet>
                      <button type="submit" disabled={formStatus === 'sending'} className="ios-btn w-full mt-2 !bg-purple-600/60 hover:!bg-purple-600 disabled:opacity-50">
                        {formStatus === 'sending' ? 'SENDING MESSAGE...' : 'SEND MESSAGE'}
                      </button>
                    </Magnet>
                  </form>
                )}
              </div>
            </div>

          </div>
        </Reveal>
      </section>
    </div>
  );
}