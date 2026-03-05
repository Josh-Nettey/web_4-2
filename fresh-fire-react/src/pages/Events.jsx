import React from 'react';
import Reveal from '../components/Reveal.jsx';
import Magnet from '../components/Magnet.jsx';

const scheduleData = [
  {
    day: "SUNDAY",
    services: [
      { time: "7:00", ampm: "AM", title: "Prophetic Encounter Service", desc: "Morning Glory" },
      { time: "10:00", ampm: "AM", title: "Holy Ghost Encounter Service", desc: "Main Celebration" }
    ]
  },
  {
    day: "TUESDAY",
    services: [
      { time: "4:00", ampm: "AM", title: "Flow Prayer Meeting", desc: "Dawn Prayers with Prophet" },
      { time: "6:00", ampm: "PM", title: "Revival @6 Service", desc: "Evening Teaching Service" }
    ]
  },
  {
    day: "WEDNESDAY",
    services: [
      { time: "5:00", ampm: "AM", title: "Prayer Changes Things", desc: "Early Morning Intercession" }
    ]
  },
  {
    day: "FRIDAY",
    services: [
      { time: "4:00", ampm: "AM", title: "Flow Prayer Meeting", desc: "Dawn Prayers with Prophet" },
      { time: "6:00", ampm: "PM", title: "Show Me Thy Glory Service", desc: "Miracle Service" }
    ]
  },
  {
    day: "SATURDAY",
    services: [
      { time: "2:00", ampm: "PM", title: "Fresh Fire Service", desc: "Youth & Young Adults Service" }
    ]
  }
];

export default function Events() {
  return (
    <div className="w-full min-h-screen pb-24">
      <section className="relative h-[80vh] w-full flex justify-center items-center overflow-hidden">
<<<<<<< HEAD
        <div className="absolute inset-0 bg-[url('/eng-service.jpg')] bg-cover bg-center z-[-2] filter grayscale-[40%]"></div>
=======
        <div className="absolute inset-0 bg-[url('eng-service.jpg')] bg-cover bg-center z-[-2] filter grayscale-[40%]"></div>
>>>>>>> 2bd5d4b0abfaa43cda14c616abe6f054b7aa4b72
        <div className="absolute inset-0 bg-black/80 z-[-1]"></div>
        <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-black to-transparent z-0 pointer-events-none"></div>

        <div className="text-center z-10 px-5 mt-16 animate-fadeUp">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-3 tracking-wide drop-shadow-xl text-white hover:scale-105 transition-transform duration-500 cursor-default">Weekly Program</h1>
          <p className="text-lg font-light text-gray-300 drop-shadow-lg">Join us throughout the week for prayer, worship, and the Word.</p>
        </div>
      </section>

      <section className="py-16 px-[5%] max-w-5xl mx-auto relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100%] h-[80%] bg-orange-500/5 blur-[120px] rounded-full pointer-events-none z-0"></div>

        <div className="relative z-10 flex flex-col gap-16">
          {scheduleData.map((dayObj, idx) => (
            <Reveal key={idx}>
              <div className="w-full">
                
                <div className="flex items-center gap-4 mb-8">
                  <h2 className="text-3xl font-extrabold text-white tracking-widest">{dayObj.day}</h2>
                  <div className="h-[2px] flex-grow bg-gradient-to-r from-orange-500/80 to-transparent rounded-full"></div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {dayObj.services.map((service, sIdx) => (
                    <div key={sIdx} className="ios-glass p-6 hover:-translate-y-2 hover:border-orange-500/40 transition-all duration-300 flex items-center gap-5 group">
                      <div className="w-[75px] h-[75px] ios-icon-glass shrink-0 flex-col group-hover:border-orange-500/50">
                        <span className="text-2xl font-bold text-orange-400 leading-none relative z-10">{service.time}</span>
                        <span className="text-xs font-semibold text-gray-400 mt-1 relative z-10">{service.ampm}</span>
                      </div>

                      <div className="relative z-10">
                        <h3 className="text-lg font-bold text-white mb-1 leading-tight group-hover:text-orange-100 transition-colors">{service.title}</h3>
                        <p className="text-gray-400 text-sm font-light">{service.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}