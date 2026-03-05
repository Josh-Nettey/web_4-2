import React, { useState } from 'react';
import { FaPray, FaCheckCircle } from 'react-icons/fa';
import Magnet from '../components/Magnet.jsx';
import Reveal from '../components/Reveal.jsx';
import toast from 'react-hot-toast';

export default function Jesus() {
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
    <div className="w-full min-h-screen pb-20">
      <section className="relative h-[80vh] w-full flex justify-center items-center overflow-hidden">
<<<<<<< HEAD
        <div className="absolute inset-0 bg-[url('/witness.jpg')] bg-cover bg-center z-[-2]"></div>
=======
        <div className="absolute inset-0 bg-[url('witness.jpg')] bg-cover bg-center z-[-2]"></div>
>>>>>>> 2bd5d4b0abfaa43cda14c616abe6f054b7aa4b72
        <div className="absolute inset-0 bg-black/70 z-[-1]"></div>
        <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-black to-transparent z-0 pointer-events-none"></div>
        
        <div className="text-center z-10 px-5 mt-16 animate-fadeUp">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-3 tracking-wide drop-shadow-xl text-white hover:scale-105 transition-transform duration-500 cursor-default">Salvation</h1>
          <p className="text-lg md:text-xl font-light text-gray-200 drop-shadow-lg">Who He is and what His love means to us.</p>
        </div>
      </section>

      <section className="py-20 px-[5%] max-w-4xl mx-auto space-y-16">
        <Reveal>
          <div>
            <h2 className="text-3xl font-bold text-white mb-2 hover:scale-105 transition-transform duration-500 cursor-default origin-left">A Love Like No Other</h2>
            <hr className="w-16 h-1 border-none rounded bg-gradient-to-r from-blue-500 to-cyan-400 mb-6" />
            <p className="text-gray-300 text-lg leading-relaxed mb-4">The great love of God will change your life forever. This love is greater than anything found on Earth. Your mother may love you, your father may love you, but none of them died for you. Your partner may love you, but they cannot save your soul.</p>
            <p className="text-gray-300 text-lg leading-relaxed">Jesus is the embodiment of unconditional, all-consuming love. The kind of love that assures you will live forever.</p>
          </div>
        </Reveal>

        <Reveal>
          <div>
            <h2 className="text-3xl font-bold text-white mb-2 hover:scale-105 transition-transform duration-500 cursor-default origin-left">The Great Sacrifice</h2>
            <hr className="w-16 h-1 border-none rounded bg-gradient-to-r from-orange-400 to-red-500 mb-6" />
            <p className="text-gray-300 text-lg leading-relaxed mb-4">Jesus' love was so deep that He sought to spend eternity with us. But the Bible says in <strong className="text-white">Romans 3:23</strong>, that <em className="italic text-white">"ALL have sinned and come short of the Glory of God."</em></p>
            <p className="text-gray-300 text-lg leading-relaxed">To remedy this, Jesus gave His life for us so we could have eternal life and be with Him forever. There is no quantifiable love on this earth greater than the love of God that caused Him to sacrifice His only Son for us.</p>
          </div>
        </Reveal>

        <Reveal>
          <div>
            <h2 className="text-3xl font-bold text-white mb-2 hover:scale-105 transition-transform duration-500 cursor-default origin-left">A New Beginning</h2>
            <hr className="w-16 h-1 border-none rounded bg-gradient-to-r from-purple-500 to-pink-500 mb-6" />
            <p className="text-gray-300 text-lg leading-relaxed mb-4">When you open your heart to receive this great love, you will be <strong className="text-white">Born Again</strong>. You will become a new creation and live a totally different life. You will escape punishment and gain a Father who loves you.</p>
            <p className="text-gray-300 text-lg leading-relaxed">Jesus loves you, and He wants to spend eternity loving you. If you want to accept this free gift of salvation, repeat this prayer below with your whole heart.</p>
          </div>
        </Reveal>
      </section>

      <section className="py-10 px-[5%] flex justify-center">
        <Reveal>
          <div className="ios-glass p-10 md:p-16 max-w-4xl text-center relative">
            <div className="absolute inset-0 bg-blue-500/5 blur-[100px] rounded-full z-0 pointer-events-none"></div>
            <Magnet>
            <div className="w-20 h-20 mx-auto ios-icon-glass text-blue-400 text-4xl mb-6">
              <FaPray className="relative z-10" />
            </div>
            </Magnet>
            <h3 className="text-3xl font-bold text-white mb-8 relative z-10">Say This Prayer</h3>
            <p className="text-xl md:text-2xl font-light italic leading-relaxed text-gray-200 relative z-10">
              "Lord Jesus, I come to You today. I am a sinner. I cannot save myself. I repent of my sins and surrender my life to You. I believe that You died on the Cross for me and that You rose again on the third day. Wash me with Your blood. Write my name in the Book of Life. Today, I confess that Jesus is my Lord and my Savior. Thank You, Jesus, for saving me! Amen."
            </p>
          </div>
        </Reveal>
      </section>

      <section className="py-20 px-[5%] max-w-2xl mx-auto text-center">
        <Reveal>
          <h2 className="text-4xl font-bold text-white mb-2 hover:scale-105 transition-transform duration-500 cursor-default">Did you pray?</h2>
          <p className="text-gray-400 mb-10 text-lg">We want to send you a free gift to help you start your new walk with God.</p>

          <div className="ios-glass p-8 md:p-10">
            {formStatus === 'success' ? (
              <div className="text-center py-5 relative z-10">
                <div className="w-20 h-20 mx-auto ios-icon-glass text-green-400 text-4xl mb-6">
                  <FaCheckCircle className="relative z-10" />
                </div>
                <h3 className="text-3xl font-bold text-white mb-3">Hallelujah!</h3>
                <p className="text-gray-300 text-lg mb-8">We are rejoicing with you! We have received your details and will send a free gift to your email shortly.</p>
                <Magnet>
                  <button onClick={() => setFormStatus('')} className="ios-btn">Submit another response</button>
                </Magnet>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 text-left relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <input type="text" name="firstName" placeholder="First Name" required className="ios-input" />
                  <input type="text" name="lastName" placeholder="Last Name" required className="ios-input" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <input type="email" name="email" placeholder="Email Address" required className="ios-input" />
                  <input type="tel" name="phone" placeholder="Phone Number" required className="ios-input" />
                </div>
                
                <Magnet>
                  <button type="submit" disabled={formStatus === 'sending'} className="ios-btn w-full mt-4 !bg-blue-600/60 hover:!bg-blue-600 disabled:opacity-50">
                    {formStatus === 'sending' ? 'SENDING...' : 'I PRAYED THIS PRAYER'}
                  </button>
                </Magnet>
              </form>
            )}
          </div>
        </Reveal>
      </section>
    </div>
  );
}