import React, { useState } from 'react';
import { FaStar, FaMicrophoneAlt, FaCamera, FaPaperPlane } from 'react-icons/fa';
import Magnet from '../components/Magnet.jsx';
import Reveal from '../components/Reveal.jsx';
import toast from 'react-hot-toast';

export default function GetInvolved() {
  const [formStatus, setFormStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('sending');
    const form = e.target;
    
    try {
      const response = await fetch("https://formspree.io/f/xzdakqjy", {
        method: "POST", body: new FormData(form), headers: { 'Accept': 'application/json' }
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
    <div className="w-full min-h-screen pb-24">
      <section className="relative h-[80vh] w-full flex justify-center items-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('/media.jpg')] bg-cover bg-center z-[-2]"></div>
        <div className="absolute inset-0 bg-black/75 z-[-1]"></div>
        <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-black to-transparent z-0 pointer-events-none"></div>
        
        <div className="text-center z-10 px-5 mt-16 animate-fadeUp">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-3 tracking-wide drop-shadow-xl text-white hover:scale-105 transition-transform duration-500 cursor-default">Serve With Us</h1>
          <p className="text-lg md:text-xl font-light text-gray-300 drop-shadow-lg mb-8">Use your gifts to make a difference in the House of God.</p>
          <Magnet>
            <a href="#volunteer-form" className="ios-btn">Join a Team</a>
          </Magnet>
        </div>
      </section>

      <section className="py-24 px-[5%] max-w-6xl mx-auto">
        <Reveal>
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-white mb-4 hover:scale-105 transition-transform duration-500 cursor-default">Find Your Place</h2>
            <hr className="w-16 mx-auto h-1 border-none rounded bg-gradient-to-r from-purple-500 to-pink-500 mb-6" />
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">There is a place for everyone in the body of Christ. Whether you are gifted in music, administration, media, hospitality, or want to learn, we want to help you plug in and serve.</p>
          </div>
        </Reveal>

        {/* Dancing Stars */}
        <Reveal>
          <div className="relative flex flex-col md:flex-row gap-12 items-center mb-32">
            {/* Faded Edge Background Image */}
            <div 
              className="absolute inset-[-20%] z-0 pointer-events-none opacity-30"
              style={{
                backgroundImage: `url('dance4.jpg')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                maskImage: 'radial-gradient(ellipse at center, black 10%, transparent 70%)',
                WebkitMaskImage: 'radial-gradient(ellipse at center, black 10%, transparent 70%)',
              }}
            ></div>

            <div className="flex-1 text-left ios-glass p-10 relative z-10">
              <div className="w-16 h-16 ios-icon-glass text-pink-400 text-2xl mb-6">
                <FaStar className="relative z-10" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2 relative z-10">The Dancing Stars</h3>
              <h4 className="text-pink-400 font-medium mb-4 relative z-10">Express Worship Through Movement</h4>
              <p className="text-gray-400 leading-relaxed relative z-10 mb-6">Join our dynamic dance ministry where we express our worship through choreographed movements. The Dancing Stars are dedicated to glorifying God through the art of dance.</p>
            </div>
            <div className="flex-1 w-full grid grid-cols-2 grid-rows-2 gap-4 h-[400px] relative z-10">
              <img src="dance3.jpg" className="col-span-1 row-span-2 w-full h-full object-cover rounded-2xl ios-glass !p-1" alt="Dance Main" />
              <img src="dance2.jpg" className="w-full h-full object-cover rounded-2xl ios-glass !p-1" alt="Dance 2" />
              <img src="dance1.jpg" className="w-full h-full object-cover rounded-2xl ios-glass !p-1" alt="Dance 3" />
            </div>
          </div>
        </Reveal>

        {/* The Living Waters Singers */}
        <Reveal>
          <div className="relative flex flex-col md:flex-row-reverse gap-12 items-center mb-32">
            {/* Faded Edge Background Image */}
            <div 
              className="absolute inset-[-20%] z-0 pointer-events-none opacity-30"
              style={{
                backgroundImage: `url('choir4.jpg')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                maskImage: 'radial-gradient(ellipse at center, black 10%, transparent 70%)',
                WebkitMaskImage: 'radial-gradient(ellipse at center, black 10%, transparent 70%)',
              }}
            ></div>

            <div className="flex-1 text-left ios-glass p-10 relative z-10">
              <div className="w-16 h-16 ios-icon-glass text-blue-400 text-2xl mb-6">
                <FaMicrophoneAlt className="relative z-10" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2 relative z-10">Living Waters Singers</h3>
              <h4 className="text-blue-400 font-medium mb-4 relative z-10">Voices United in Praise</h4>
              <p className="text-gray-400 leading-relaxed relative z-10 mb-6">Be part of our spirit-filled choir that leads worship and ministers through powerful gospel music. The Living Waters Singers is more than a choir; it's a family united in praise.</p>
            </div>
            <div className="flex-1 w-full grid grid-cols-2 grid-rows-2 gap-4 h-[400px] relative z-10">
              <img src="choir2.jpg" className="col-span-1 row-span-2 w-full h-full object-cover rounded-2xl ios-glass !p-1 col-start-2" alt="Choir Main" />
              <img src="choir1.jpg" className="w-full h-full object-cover rounded-2xl ios-glass !p-1 col-start-1 row-start-1" alt="Choir 1" />
              <img src="choir3.jpg" className="w-full h-full object-cover rounded-2xl ios-glass !p-1 col-start-1 row-start-2" alt="Choir 2" />
            </div>
          </div>
        </Reveal>

        {/* Media */}
        <Reveal>
          <div className="relative flex flex-col md:flex-row gap-12 items-center mb-20">
            {/* Faded Edge Background Image */}
            <div 
              className="absolute inset-[-20%] z-0 pointer-events-none opacity-30"
              style={{
                backgroundImage: `url('media4.jpg')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                maskImage: 'radial-gradient(ellipse at center, black 10%, transparent 70%)',
                WebkitMaskImage: 'radial-gradient(ellipse at center, black 10%, transparent 70%)',
              }}
            ></div>

            <div className="flex-1 text-left ios-glass p-10 relative z-10">
              <div className="w-16 h-16 ios-icon-glass text-orange-400 text-2xl mb-6">
                <FaCamera className="relative z-10" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2 relative z-10">Media & Production</h3>
              <h4 className="text-orange-400 font-medium mb-4 relative z-10">Capturing the Move of God</h4>
              <p className="text-gray-400 leading-relaxed relative z-10 mb-6">Help capture the moment through photography, videography, sound engineering, and live stream broadcast. We are the digital eyes and ears of the church.</p>
            </div>
            <div className="flex-1 w-full grid grid-cols-2 grid-rows-2 gap-4 h-[400px] relative z-10">
              <img src="media1.jpg" className="col-span-1 row-span-2 w-full h-full object-cover rounded-2xl ios-glass !p-1" alt="Media Main" />
              <img src="media2.jpg" className="w-full h-full object-cover rounded-2xl ios-glass !p-1" alt="Media 1" />
              <img src="media3.jpg" className="w-full h-full object-cover rounded-2xl ios-glass !p-1" alt="Media 2" />
            </div>
          </div>
        </Reveal>
      </section>

      {/* Volunteer Form */}
      <section id="volunteer-form" className="py-20 px-[5%] max-w-3xl mx-auto text-center relative">
        <div className="absolute inset-0 bg-orange-500/5 blur-[100px] rounded-full z-0 pointer-events-none"></div>
        <Reveal>
          <div className="ios-glass p-10 shadow-2xl relative z-10">
            <h2 className="text-4xl font-bold text-white mb-3 relative z-10 hover:scale-105 transition-transform duration-500 cursor-default">Sign Up to Serve</h2>
            <hr className="w-16 mx-auto h-1 border-none rounded bg-gradient-to-r from-orange-400 to-red-500 mb-6 relative z-10" />
            <p className="text-gray-400 mb-10 relative z-10">Fill out the form below and a team leader will contact you shortly.</p>

            <div className="relative z-10">
              {formStatus === 'success' ? (
                <div className="py-10">
                  <div className="w-20 h-20 mx-auto ios-icon-glass text-green-400 text-4xl mb-6">
                    <FaPaperPlane className="relative z-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Application Received!</h3>
                  <p className="text-gray-300">Thank you for stepping up to serve. We will be in touch soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 text-left">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <input type="text" name="firstName" placeholder="First Name" required className="ios-input" />
                    <input type="text" name="lastName" placeholder="Last Name" required className="ios-input" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <input type="email" name="email" placeholder="Email Address" required className="ios-input" />
                    <input type="tel" name="phone" placeholder="Phone Number" required className="ios-input" />
                  </div>
                  <select name="ministry" required className="ios-input appearance-none">
                    <option value="" disabled selected>Select a Ministry</option>
                    <option value="Music" className="bg-[#1c1c1e]">The Living Waters Singers</option>
                    <option value="Media" className="bg-[#1c1c1e]">Media & Production Team</option>
                    <option value="Ushering" className="bg-[#1c1c1e]">Ushering Team</option>
                    <option value="Evangelism" className="bg-[#1c1c1e]">Dancing Stars</option>
                    <option value="Children" className="bg-[#1c1c1e]">Airport Stars</option>
                    <option value="Prayer" className="bg-[#1c1c1e]">Intercessory Prayer</option>
                  </select>
                  <Magnet>
                    <button type="submit" disabled={formStatus === 'sending'} className="ios-btn w-full mt-4 !bg-orange-600/60 hover:!bg-orange-600">
                      {formStatus === 'sending' ? 'SUBMITTING...' : 'SUBMIT APPLICATION'}
                    </button>
                  </Magnet>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}import React, { useState } from 'react';
import { FaStar, FaMicrophoneAlt, FaCamera, FaPaperPlane } from 'react-icons/fa';
import Magnet from '../components/Magnet.jsx';
import Reveal from '../components/Reveal.jsx';
import toast from 'react-hot-toast';

export default function GetInvolved() {
  const [formStatus, setFormStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('sending');
    const form = e.target;
    
    try {
      const response = await fetch("https://formspree.io/f/xzdakqjy", {
        method: "POST", body: new FormData(form), headers: { 'Accept': 'application/json' }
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
    <div className="w-full min-h-screen pb-24">
      <section className="relative h-[80vh] w-full flex justify-center items-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('media.jpg')] bg-cover bg-center z-[-2]"></div>
        <div className="absolute inset-0 bg-black/75 z-[-1]"></div>
        <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-black to-transparent z-0 pointer-events-none"></div>
        
        <div className="text-center z-10 px-5 mt-16 animate-fadeUp">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-3 tracking-wide drop-shadow-xl text-white hover:scale-105 transition-transform duration-500 cursor-default">Serve With Us</h1>
          <p className="text-lg md:text-xl font-light text-gray-300 drop-shadow-lg mb-8">Use your gifts to make a difference in the House of God.</p>
          <Magnet>
            <a href="#volunteer-form" className="ios-btn">Join a Team</a>
          </Magnet>
        </div>
      </section>

      <section className="py-24 px-[5%] max-w-6xl mx-auto">
        <Reveal>
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-white mb-4 hover:scale-105 transition-transform duration-500 cursor-default">Find Your Place</h2>
            <hr className="w-16 mx-auto h-1 border-none rounded bg-gradient-to-r from-purple-500 to-pink-500 mb-6" />
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">There is a place for everyone in the body of Christ. Whether you are gifted in music, administration, media, hospitality, or want to learn, we want to help you plug in and serve.</p>
          </div>
        </Reveal>

        {/* Dancing Stars */}
        <Reveal>
          <div className="relative flex flex-col md:flex-row gap-12 items-center mb-32">
            {/* Faded Edge Background Image */}
            <div 
              className="absolute inset-[-20%] z-0 pointer-events-none opacity-30"
              style={{
                backgroundImage: `url('dance4.jpg')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                maskImage: 'radial-gradient(ellipse at center, black 10%, transparent 70%)',
                WebkitMaskImage: 'radial-gradient(ellipse at center, black 10%, transparent 70%)',
              }}
            ></div>

            <div className="flex-1 text-left ios-glass p-10 relative z-10">
              <div className="w-16 h-16 ios-icon-glass text-pink-400 text-2xl mb-6">
                <FaStar className="relative z-10" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2 relative z-10">The Dancing Stars</h3>
              <h4 className="text-pink-400 font-medium mb-4 relative z-10">Express Worship Through Movement</h4>
              <p className="text-gray-400 leading-relaxed relative z-10 mb-6">Join our dynamic dance ministry where we express our worship through choreographed movements. The Dancing Stars are dedicated to glorifying God through the art of dance.</p>
            </div>
            <div className="flex-1 w-full grid grid-cols-2 grid-rows-2 gap-4 h-[400px] relative z-10">
              <img src="dance3.jpg" className="col-span-1 row-span-2 w-full h-full object-cover rounded-2xl ios-glass !p-1" alt="Dance Main" />
              <img src="dance2.jpg" className="w-full h-full object-cover rounded-2xl ios-glass !p-1" alt="Dance 2" />
              <img src="dance1.jpg" className="w-full h-full object-cover rounded-2xl ios-glass !p-1" alt="Dance 3" />
            </div>
          </div>
        </Reveal>

        {/* The Living Waters Singers */}
        <Reveal>
          <div className="relative flex flex-col md:flex-row-reverse gap-12 items-center mb-32">
            {/* Faded Edge Background Image */}
            <div 
              className="absolute inset-[-20%] z-0 pointer-events-none opacity-30"
              style={{
                backgroundImage: `url('choir4.jpg')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                maskImage: 'radial-gradient(ellipse at center, black 10%, transparent 70%)',
                WebkitMaskImage: 'radial-gradient(ellipse at center, black 10%, transparent 70%)',
              }}
            ></div>

            <div className="flex-1 text-left ios-glass p-10 relative z-10">
              <div className="w-16 h-16 ios-icon-glass text-blue-400 text-2xl mb-6">
                <FaMicrophoneAlt className="relative z-10" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2 relative z-10">Living Waters Singers</h3>
              <h4 className="text-blue-400 font-medium mb-4 relative z-10">Voices United in Praise</h4>
              <p className="text-gray-400 leading-relaxed relative z-10 mb-6">Be part of our spirit-filled choir that leads worship and ministers through powerful gospel music. The Living Waters Singers is more than a choir; it's a family united in praise.</p>
            </div>
            <div className="flex-1 w-full grid grid-cols-2 grid-rows-2 gap-4 h-[400px] relative z-10">
              <img src="choir2.jpg" className="col-span-1 row-span-2 w-full h-full object-cover rounded-2xl ios-glass !p-1 col-start-2" alt="Choir Main" />
              <img src="choir1.jpg" className="w-full h-full object-cover rounded-2xl ios-glass !p-1 col-start-1 row-start-1" alt="Choir 1" />
              <img src="choir3.jpg" className="w-full h-full object-cover rounded-2xl ios-glass !p-1 col-start-1 row-start-2" alt="Choir 2" />
            </div>
          </div>
        </Reveal>

        {/* Media */}
        <Reveal>
          <div className="relative flex flex-col md:flex-row gap-12 items-center mb-20">
            {/* Faded Edge Background Image */}
            <div 
              className="absolute inset-[-20%] z-0 pointer-events-none opacity-30"
              style={{
                backgroundImage: `url('media4.jpg')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                maskImage: 'radial-gradient(ellipse at center, black 10%, transparent 70%)',
                WebkitMaskImage: 'radial-gradient(ellipse at center, black 10%, transparent 70%)',
              }}
            ></div>

            <div className="flex-1 text-left ios-glass p-10 relative z-10">
              <div className="w-16 h-16 ios-icon-glass text-orange-400 text-2xl mb-6">
                <FaCamera className="relative z-10" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2 relative z-10">Media & Production</h3>
              <h4 className="text-orange-400 font-medium mb-4 relative z-10">Capturing the Move of God</h4>
              <p className="text-gray-400 leading-relaxed relative z-10 mb-6">Help capture the moment through photography, videography, sound engineering, and live stream broadcast. We are the digital eyes and ears of the church.</p>
            </div>
            <div className="flex-1 w-full grid grid-cols-2 grid-rows-2 gap-4 h-[400px] relative z-10">
              <img src="media1.jpg" className="col-span-1 row-span-2 w-full h-full object-cover rounded-2xl ios-glass !p-1" alt="Media Main" />
              <img src="media2.jpg" className="w-full h-full object-cover rounded-2xl ios-glass !p-1" alt="Media 1" />
              <img src="media3.jpg" className="w-full h-full object-cover rounded-2xl ios-glass !p-1" alt="Media 2" />
            </div>
          </div>
        </Reveal>
      </section>

      {/* Volunteer Form */}
      <section id="volunteer-form" className="py-20 px-[5%] max-w-3xl mx-auto text-center relative">
        <div className="absolute inset-0 bg-orange-500/5 blur-[100px] rounded-full z-0 pointer-events-none"></div>
        <Reveal>
          <div className="ios-glass p-10 shadow-2xl relative z-10">
            <h2 className="text-4xl font-bold text-white mb-3 relative z-10 hover:scale-105 transition-transform duration-500 cursor-default">Sign Up to Serve</h2>
            <hr className="w-16 mx-auto h-1 border-none rounded bg-gradient-to-r from-orange-400 to-red-500 mb-6 relative z-10" />
            <p className="text-gray-400 mb-10 relative z-10">Fill out the form below and a team leader will contact you shortly.</p>

            <div className="relative z-10">
              {formStatus === 'success' ? (
                <div className="py-10">
                  <div className="w-20 h-20 mx-auto ios-icon-glass text-green-400 text-4xl mb-6">
                    <FaPaperPlane className="relative z-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Application Received!</h3>
                  <p className="text-gray-300">Thank you for stepping up to serve. We will be in touch soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 text-left">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <input type="text" name="firstName" placeholder="First Name" required className="ios-input" />
                    <input type="text" name="lastName" placeholder="Last Name" required className="ios-input" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <input type="email" name="email" placeholder="Email Address" required className="ios-input" />
                    <input type="tel" name="phone" placeholder="Phone Number" required className="ios-input" />
                  </div>
                  <select name="ministry" required className="ios-input appearance-none">
                    <option value="" disabled selected>Select a Ministry</option>
                    <option value="Music" className="bg-[#1c1c1e]">The Living Waters Singers</option>
                    <option value="Media" className="bg-[#1c1c1e]">Media & Production Team</option>
                    <option value="Ushering" className="bg-[#1c1c1e]">Ushering Team</option>
                    <option value="Evangelism" className="bg-[#1c1c1e]">Dancing Stars</option>
                    <option value="Children" className="bg-[#1c1c1e]">Airport Stars</option>
                    <option value="Prayer" className="bg-[#1c1c1e]">Intercessory Prayer</option>
                  </select>
                  <Magnet>
                    <button type="submit" disabled={formStatus === 'sending'} className="ios-btn w-full mt-4 !bg-orange-600/60 hover:!bg-orange-600">
                      {formStatus === 'sending' ? 'SUBMITTING...' : 'SUBMIT APPLICATION'}
                    </button>
                  </Magnet>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}