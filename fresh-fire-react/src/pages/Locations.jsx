import React from 'react';
import { FaChurch, FaMapMarkerAlt, FaRegClock, FaLocationArrow, FaMapPin, FaAngleRight } from 'react-icons/fa';
import Magnet from '../components/Magnet';
import Reveal from '../components/Reveal';

export default function Locations() {
  return (
    <div className="w-full min-h-screen pb-20">
      <section className="relative h-[80vh] w-full flex justify-center items-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center z-[-2]"></div>
        <div className="absolute inset-0 bg-black/70 z-[-1]"></div>
        <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-black to-transparent z-0 pointer-events-none"></div>
        
        <div className="text-center z-10 px-5 mt-16 animate-fadeUp">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-3 tracking-wide drop-shadow-xl text-white hover:scale-105 transition-transform duration-500 cursor-default">Our Location</h1>
          <p className="text-lg md:text-xl font-light text-gray-300 drop-shadow-lg">Come fellowship with us. We can't wait to welcome you home.</p>
        </div>
      </section>

      <section className="py-24 px-[5%] max-w-6xl mx-auto relative">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[50%] h-[80%] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none z-0"></div>

        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-16 relative z-10 items-center">
            
            <div>
              <div className="w-16 h-16 ios-icon-glass text-3xl text-cyan-400 mb-6">
                <FaChurch className="relative z-10" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 hover:scale-105 transition-transform duration-500 cursor-default origin-left">Headquarters</h2>
              <hr className="w-16 h-1 border-none rounded bg-gradient-to-r from-blue-500 to-cyan-400 mb-10" />
              
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-white flex items-center gap-3 mb-2">
                    <FaMapMarkerAlt className="text-cyan-400" /> Address
                  </h3>
                  <p className="text-gray-400 leading-relaxed pl-8">
                    Light of the World Cathedral<br />Kpakpo Brown Street, Korle Gonno<br />Accra, Ghana
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white flex items-center gap-3 mb-2">
                    <FaRegClock className="text-cyan-400" /> Main Service Times
                  </h3>
                  <p className="text-gray-400 leading-relaxed pl-8 space-y-1">
                    <strong className="text-gray-200 block">Sunday:</strong> 7:00 AM & 10:00 AM<br />
                    <strong className="text-gray-200 block">Tuesday:</strong> 6:00 PM<br />
                    <strong className="text-gray-200 block">Friday:</strong> 6:00 PM
                  </p>
                </div>
              </div>

              <Magnet>
                <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="ios-btn mt-10 gap-2">
                  <FaLocationArrow /> GET DIRECTIONS
                </a>
              </Magnet>
            </div>

            <div className="w-full h-[400px] lg:h-[500px] ios-glass !p-2">
              <div className="w-full h-full relative z-10 rounded-2xl overflow-hidden">
                <iframe 
                  src="https://maps.google.com/maps?q=East%20Legon,%20Accra,%20Ghana&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full filter contrast-125 brightness-90 hover:contrast-100 hover:brightness-100 transition-all duration-500"
                  style={{border: 0}} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Church Location Map"
                ></iframe>
              </div>
            </div>

          </div>
        </Reveal>
      </section>

      <section className="py-24 px-[5%] relative">
        <Reveal>
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-white mb-4 hover:scale-105 transition-transform duration-500 cursor-default">Other Branches</h2>
              <p className="text-lg text-gray-400 mb-6">Find a branch near your community.</p>
              <hr className="w-16 mx-auto h-1 border-none rounded bg-gradient-to-r from-orange-400 to-red-500" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="ios-glass p-8 hover:-translate-y-2 group cursor-pointer transition-transform duration-300">
                <h4 className="text-2xl font-bold text-white mb-3 relative z-10">Banana Inn Branch</h4>
                <p className="text-gray-400 flex items-center gap-2 mb-6 relative z-10"><FaMapPin className="text-orange-500" /> Community 11, Dansoman</p>
                <a href="#" className="text-orange-400 font-semibold flex items-center gap-2 group-hover:text-orange-300 transition-colors relative z-10">
                  View Details <FaAngleRight />
                </a>
              </div>

              <div className="ios-glass p-8 hover:-translate-y-2 group cursor-pointer transition-transform duration-300">
                <h4 className="text-2xl font-bold text-white mb-3 relative z-10">Agege Branch</h4>
                <p className="text-gray-400 flex items-center gap-2 mb-6 relative z-10"><FaMapPin className="text-orange-500" /> Agege Area</p>
                <a href="#" className="text-orange-400 font-semibold flex items-center gap-2 group-hover:text-orange-300 transition-colors relative z-10">
                  View Details <FaAngleRight />
                </a>
              </div>

              <div className="ios-glass p-8 hover:-translate-y-2 group cursor-pointer transition-transform duration-300">
                <h4 className="text-2xl font-bold text-white mb-3 relative z-10">Dansoman Branch</h4>
                <p className="text-gray-400 flex items-center gap-2 mb-6 relative z-10"><FaMapPin className="text-orange-500" /> Near Dansoman Roundabout</p>
                <a href="#" className="text-orange-400 font-semibold flex items-center gap-2 group-hover:text-orange-300 transition-colors relative z-10">
                  View Details <FaAngleRight />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}