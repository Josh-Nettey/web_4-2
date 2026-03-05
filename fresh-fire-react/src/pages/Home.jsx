import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FaApple, FaSpotify, FaDeezer, FaGooglePlay, FaAppStore } from 'react-icons/fa';
import Magnet from '../components/Magnet';
import Reveal from '../components/Reveal';

const AnimatedCounter = ({ target }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let start = 0;
          const end = parseInt(target);
          const increment = end / 60;
          const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.ceil(start));
            }
          }, 16);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    if (countRef.current) observer.observe(countRef.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={countRef}>{count}</span>;
};

export default function Home() {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <div className="w-full min-h-screen">
      
      {/* HERO SECTION */}
      <section className="relative h-screen w-full flex justify-center items-center overflow-hidden bg-black">
        <video autoPlay loop muted playsInline className="absolute top-1/2 left-1/2 min-w-full min-h-full -translate-x-1/2 -translate-y-1/2 z-0 object-cover filter brightness-75">
          <source src="/elevationworship.mp4" type="video/mp4" />
        </video>
        <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-black to-transparent z-10 pointer-events-none"></div>
        
        <div className="text-center z-20 px-5 max-w-3xl mt-16">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-3 tracking-wide drop-shadow-xl text-white hover:scale-105 transition-transform duration-500 cursor-default animate-fadeUp opacity-0">
            Fresh Fire Church
          </h1>
          <p className="text-lg md:text-xl font-light mb-10 text-gray-200 drop-shadow-lg opacity-0 animate-fadeUp" style={{animationDelay: '0.3s'}}>
            Igniting a passion for Christ in a vibrant generation.
          </p>
          <div className="flex gap-5 justify-center opacity-0 animate-fadeUp" style={{animationDelay: '0.6s'}}>
            <Magnet>
              <a href="#give" className="ios-btn text-lg">Give</a>
            </Magnet>
            <Magnet>
              <Link to="/events" className="ios-btn text-lg">Join Us</Link>
            </Magnet>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 px-[5%] relative z-10">
        <Reveal>
          <div className="text-center relative z-10 mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white hover:scale-105 transition-transform duration-500 cursor-default">Fresh Fire Church</h2>
            <p className="text-lg md:text-xl font-light text-gray-300 max-w-2xl mx-auto mb-6">
              We believe in Jesus, soul winning and working for the Lord all day long.
            </p>
            <hr className="w-20 mx-auto h-1 border-none rounded bg-gradient-to-br from-red-600 via-yellow-500 to-blue-600 shadow-[0_2px_10px_rgba(242,169,0,0.3)]" />
          </div>
        </Reveal>
        
        <Reveal delay={200}>
          <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-12 max-w-6xl mx-auto relative z-10 items-center">
            <div className="text-gray-300 text-lg leading-relaxed space-y-6">
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
              <p>Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Curabitur pretium tincidunt lacus.</p>
              <p>Integer in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula.</p>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore odio iusto dignissimos laborum sed, ex a quis qui doloribus molestias mollitia quam, eum dolor totam consequuntur esse itaque atque ullam!</p>
              <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed possimus dolore blanditiis, quod autem quibusdam nesciunt laborum dignissimos nobis eum repellendus est quaerat maxime. Beatae itaque libero omnis recusandae quas!</p>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum itaque quaerat dignissimos explicabo tempore natus ea amet sequi est doloremque! Nam sed necessitatibus quod ea atque deserunt esse in inventore.</p>
              <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quos nemo corrupti totam doloribus soluta officia, officiis repudiandae unde cumque. Voluptates quae laboriosam beatae dignissimos porro esse tenetur ipsam voluptatibus hic!</p>
            </div>
            
            <div className="flex justify-center w-full">
              <div className="ios-glass p-5 text-center w-full max-w-[300px] group hover:-translate-y-2 transition-transform duration-500">
                <img src="/bishopportrait.jpg" alt="Bishop Portrait" className="w-full rounded-2xl mb-4 shadow-lg object-cover relative z-10 group-hover:scale-105 transition-transform duration-500" />
                <h3 className="text-xl font-bold text-white mb-1 relative z-10">Bishop Name</h3>
                <p className="text-gray-400 text-sm mb-2 relative z-10">Lead Pastor</p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* STORY SECTION - COMPLETELY REBUILT FOR ABSOLUTE IMAGE POSITIONING */}
      {/* Added group to trigger hover scaling, and overflow-hidden to stop image bleeding */}
      <section id="story" className="py-24 px-[5%] relative z-10 overflow-hidden group">
        
        {/* BACKGROUND IMAGE LAYER (Always behind the text) */}
        <div className="absolute inset-0 z-0 flex justify-end items-end pointer-events-none">
          {/* Mobile Image: Covers the whole background, faded out for readability */}
          <img src="/bishopcutout.png" alt="Founder Background" className="w-full h-full object-cover object-top opacity-20 md:hidden group-hover:scale-110 transition-transform duration-1000 ease-out origin-center" />
          
          {/* Desktop Image: Anchored to the right side, spans full height, stays crisp */}
          <img src="/bishopcutout.png" alt="Founder" className="hidden md:block w-[50%] lg:w-[45%] h-[110%] object-cover object-top opacity-100 group-hover:scale-105 transition-transform duration-1000 ease-out origin-bottom translate-y-4" />
        </div>

        {/* GRADIENT OVERLAYS FOR READABILITY AND BLENDING */}
        {/* Mobile: Fades black up from the bottom so text is bright */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent md:hidden z-0 pointer-events-none"></div>
        {/* Desktop: Smoothly blends the left text side into the right image side */}
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-black via-black/90 to-transparent w-[65%] z-0 pointer-events-none"></div>

        {/* TEXT CONTENT LAYER */}
        <Reveal>
          <div className="relative z-10 max-w-6xl mx-auto w-full pointer-events-auto flex">
            {/* Constrains the text to the left side on desktop, preventing overlap */}
            <div className="md:w-[60%] lg:w-[55%] text-left">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white hover:scale-105 transition-transform duration-500 cursor-default origin-left">Our Founder</h2>
              <hr className="w-20 mb-6 h-1 border-none rounded bg-gradient-to-br from-red-600 via-yellow-500 to-blue-600 shadow-[0_2px_10px_rgba(242,169,0,0.3)]" />
              
              <div className="text-gray-300 text-lg leading-relaxed space-y-6">
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                <p>Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Curabitur pretium tincidunt lacus.</p>
                <p>Integer in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula.</p>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore odio iusto dignissimos laborum sed, ex a quis qui doloribus molestias mollitia quam, eum dolor totam consequuntur esse itaque atque ullam!</p>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed possimus dolore blanditiis, quod autem quibusdam nesciunt laborum dignissimos nobis eum repellendus est quaerat maxime. Beatae itaque libero omnis recusandae quas!</p>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum itaque quaerat dignissimos explicabo tempore natus ea amet sequi est doloremque! Nam sed necessitatibus quod ea atque deserunt esse in inventore.</p>
                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quos nemo corrupti totam doloribus soluta officia, officiis repudiandae unde cumque. Voluptates quae laboriosam beatae dignissimos porro esse tenetur ipsam voluptatibus hic!</p>
                <div className="mt-8">
                  <Magnet>
                    <a href="#" className="ios-btn">Visit Bishop Dag's Page</a>
                  </Magnet>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* CHANNEL SECTION */}
      <section id="channel" className="py-24 px-[5%] relative z-10 overflow-hidden bg-black">
        <div 
          className="absolute inset-0 z-0 opacity-40 pointer-events-none"
          style={{ backgroundImage: "url('/channels-bg2.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}
        ></div>
        
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-12 max-w-6xl mx-auto relative z-10 items-center">
            <div className="text-left">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white hover:scale-105 transition-transform duration-500 cursor-default origin-left">Fresh Fire Channel</h2>
              <hr className="w-20 mb-6 h-1 border-none rounded bg-gradient-to-br from-red-600 via-yellow-500 to-blue-600 shadow-[0_2px_10px_rgba(242,169,0,0.3)]" />
              <p className="text-lg md:text-xl font-light text-gray-300 max-w-xl mb-10 leading-relaxed">
                Your ALL ACCESS PASS to everything that is happening at FreshFire around the globe!
              </p>
              <Magnet>
                <a href="https://youtube.com" target="_blank" rel="noreferrer" className="ios-btn">WATCH FREE →</a>
              </Magnet>
            </div>

            <div className="flex justify-center w-full">
              <div 
                className="ios-glass !p-2 aspect-video w-full max-w-lg cursor-pointer group hover:scale-[1.03] transition-transform duration-500"
                onClick={() => setActiveVideo("dQw4w9WgXcQ")}
              >
                <div className="w-full h-full relative rounded-2xl overflow-hidden z-10">
                  <img src="/welcome.jpg" alt="Video Thumbnail" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300 flex justify-center items-center">
                    <div className="w-20 h-20 rounded-full bg-red-600/85 backdrop-blur-md shadow-[0_10px_30px_rgba(217,37,52,0.5)] flex justify-center items-center animate-playPulse group-hover:scale-110 transition-transform">
                      <div className="ml-2 border-l-[22px] border-l-white border-y-[14px] border-y-transparent"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* SERMONS SECTION */}
      <section id="sermons" className="py-24 px-[5%] bg-black relative border-t border-white/5 z-10 overflow-hidden">
        <div 
          className="absolute inset-0 z-0 opacity-40 pointer-events-none filter sepia-[.30] hue-rotate-[220deg] saturate-150 mix-blend-screen"
          style={{ backgroundImage: "url('/sermon-bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}
        ></div>
        
        <Reveal>  
          <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-12 max-w-6xl mx-auto relative z-10 items-center">
            <div className="text-left">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white hover:scale-105 transition-transform duration-500 cursor-default origin-left">Dag Sermons</h2>
              <hr className="w-20 mb-6 h-1 border-none rounded bg-gradient-to-br from-purple-500 to-purple-800 shadow-[0_2px_10px_rgba(95,10,135,0.3)]" />
              <p className="text-lg md:text-xl font-light text-gray-300 max-w-xl mb-10 leading-relaxed">
                The Dag Sermons App is out! This collection of sound teachings will transform your life and ministry.
              </p>
              <div className="flex flex-col gap-4 max-w-[200px]">
              <Magnet>
                <a href="#" target="_blank" rel="noreferrer" className="ios-btn flex items-center justify-center gap-3 py-3 px-5 hover:border-white-500 transition-all">
                  <FaAppStore className="text-xl" />
                  <span className="font-semibold text-white">App Store</span>
                </a>
              </Magnet>
              <Magnet>
                <a href="#" target="_blank" rel="noreferrer" className="ios-btn flex items-center justify-center gap-3 py-3 px-5 hover:border-white-500 transition-all">
                  <FaGooglePlay className="text-xl" />
                  <span className="font-semibold text-white">Google Play</span>
                </a>
              </Magnet>
              </div>
            </div>

            <div className="flex justify-center w-full">
              <div className="w-[300px] h-[600px] rounded-[40px] border-[8px] border-[#1a1a1c] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.7)] overflow-hidden relative bg-black animate-float">
                <img src="/screen.jpg" alt="App Screen" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </Reveal>  
      </section>

      {/* MUSIC SECTION */}
      <section id="music" className="py-24 px-[5%] bg-black relative border-t border-white/5 z-10 overflow-hidden">
        <div 
          className="absolute inset-0 z-0 opacity-30 pointer-events-none filter brightness-75 contrast-125 mix-blend-screen"
          style={{ backgroundImage: "url('/music.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}
        ></div>

        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-12 max-w-6xl mx-auto relative z-10 items-center">
            <div className="text-left">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white hover:scale-105 transition-transform duration-500 cursor-default origin-left">First Love Music</h2>
              <hr className="w-20 mb-6 h-1 border-none rounded bg-gradient-to-br from-blue-500 to-cyan-400 shadow-[0_2px_10px_rgba(54,209,220,0.3)]" />
              <p className="text-lg md:text-xl font-light text-gray-300 max-w-xl mb-10 leading-relaxed">
                Experience worship like never before. Stream our music on your favorite platform.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
              <Magnet>
                <a href="#" target="_blank" rel="noreferrer" className="ios-btn hover:border-red-500 hover:shadow-[0_0_25px_rgba(250,35,59,0.6)] flex items-center gap-2 py-3 px-5 transition-all group">
                  <FaApple className="text-lg" />
                  <span className="font-semibold text-sm">Apple Music</span>
                </a>
              </Magnet>
              <Magnet>
                <a href="#" target="_blank" rel="noreferrer" className="ios-btn hover:border-green-500 hover:shadow-[0_0_25px_rgba(30,215,96,0.6)] flex items-center gap-2 py-3 px-5 transition-all">
                  <FaSpotify className="text-lg" />
                  <span className="font-semibold text-sm">Spotify</span>
                </a>
              </Magnet>
              <Magnet>
                <a href="#" target="_blank" rel="noreferrer" className="ios-btn hover:border-purple-500 hover:shadow-[0_0_25px_rgba(162,56,255,0.6)] flex items-center gap-2 py-3 px-5 transition-all ">
                  <FaDeezer className="text-lg" />
                  <span className="font-semibold text-sm">Deezer</span>
                </a>
              </Magnet>
              </div>
            </div>

            <div className="flex justify-center w-full">
              <div className="bg-white/5 backdrop-blur-md border border-white/15 shadow-2xl rounded-3xl p-5 w-full max-w-sm relative">
                <img src="/music.jpg" alt="Worship Team" className="w-full h-[400px] object-cover rounded-2xl" />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* CAMPAIGNS SECTION */}
      <section id="campaigns" className="py-24 px-[5%] relative z-10 overflow-hidden bg-black">
        <div 
          className="absolute inset-0 z-0 opacity-30 pointer-events-none"
          style={{ backgroundImage: "url('/hjc-bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}
        ></div>
        
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-12 max-w-6xl mx-auto relative z-10 items-center">
            <div className="text-left">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white hover:scale-105 transition-transform duration-500 cursor-default origin-left">Because we can</h2>
              <hr className="w-20 mb-6 h-1 border-none rounded bg-gradient-to-br from-orange-400 to-red-500 shadow-[0_2px_10px_rgba(255,94,98,0.3)]" />
              <p className="text-lg md:text-xl font-light text-gray-300 max-w-xl mb-10 leading-relaxed">
                Over <span className="text-3xl font-extrabold text-orange-400 mx-2 drop-shadow-[0_0_15px_rgba(255,153,102,0.5)]"><AnimatedCounter target="100" /></span> million salvation decisions recorded and counting!
              </p>
              <Magnet>
                <a href="https://youtube.com/user/healingjesus" target="_blank" rel="noreferrer" className="ios-btn">HEALING JESUS CAMPAIGN →</a>
              </Magnet>
            </div>

            <div className="flex justify-center w-full">
              <div 
                className="ios-glass !p-2 aspect-video w-full max-w-lg cursor-pointer group hover:scale-[1.03] transition-transform duration-500"
                onClick={() => setActiveVideo("dQw4w9WgXcQ")}
              >
                 <div className="w-full h-full relative rounded-2xl overflow-hidden z-10">
                    <img src="/hjc.jpg" alt="Campaign Video" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300 flex justify-center items-center">
                      <div className="w-20 h-20 rounded-full bg-red-600/85 backdrop-blur-md shadow-[0_10px_30px_rgba(217,37,52,0.5)] flex justify-center items-center animate-playPulse group-hover:scale-110 transition-transform">
                        <div className="ml-2 border-l-[22px] border-l-white border-y-[14px] border-y-transparent"></div>
                      </div>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* GIVING SECTION */}
      <section id="give" className="py-32 px-[5%] relative z-10 text-center">
        <Reveal>
          <div className="max-w-2xl mx-auto flex flex-col items-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white hover:scale-105 transition-transform duration-500 cursor-default">Giving</h2>
            <hr className="w-20 mb-6 h-1 border-none rounded bg-gradient-to-br from-purple-500 to-purple-800 shadow-[0_2px_10px_rgba(95,10,135,0.3)]" />
            <p className="text-lg md:text-xl font-light text-gray-300 mb-10 leading-relaxed">
              You can give to the Fresh Fire Church if you've been blessed by any of our services in person or online. God bless you!
            </p>
            <Magnet>
              <a href="#" className="ios-btn text-lg !px-12 !py-5">CLICK HERE TO GIVE →</a>
            </Magnet>
          </div>
        </Reveal>
      </section>

      {/* GLOBAL VIDEO MODAL */}
      {activeVideo && (
        <div 
          className="fixed inset-0 bg-black/95 backdrop-blur-xl z-[9999] flex justify-center items-center p-5"
          onClick={() => setActiveVideo(null)}
        >
          <button 
            className="absolute top-8 right-8 text-white text-5xl font-light hover:text-red-600 hover:rotate-90 transition-all z-[10000]"
            onClick={() => setActiveVideo(null)}
          >
            ×
          </button>
          
          <div 
            className="w-full max-w-5xl aspect-video rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.8)] border border-white/10 bg-black animate-fadeUp"
            onClick={(e) => e.stopPropagation()} 
          >
            <iframe 
              width="100%" height="100%" 
              src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1`} 
              title="YouTube video player" frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen>
            </iframe>
          </div>
        </div>
      )}

    </div>
  );
}