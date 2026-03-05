import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils'; 

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Jesus', path: '/jesus' },
  { name: 'Events', path: '/events' },
  { name: 'Get Involved', path: '/get-involved' },
  { name: 'Locations', path: '/locations' },
  { name: 'Connect', path: '/connect' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={cn(
<<<<<<< HEAD
      "fixed bg-white/40 backdrop-blur-md left-1/2 -translate-x-1/2 flex justify-between items-center px-[5%] z-[100] transition-all duration-500 ease-out",
=======
      "fixed left-1/2 -translate-x-1/2 flex justify-between items-center px-[5%] z-[100] transition-all duration-500 ease-out",
>>>>>>> 2bd5d4b0abfaa43cda14c616abe6f054b7aa4b72
      // Rest state at top of page
      "top-0 w-full py-6 bg-transparent border-b border-white/5",
      // Scrolled state or when mobile menu is open - Apple Glass Pod
      (scrolled || isOpen) && "top-5 w-[90%] max-w-6xl py-3 ios-glass !overflow-visible rounded-[2rem] border-transparent"
    )}>
      <Link to="/" className="text-white text-2xl font-bold tracking-tight drop-shadow-md z-10 relative">
        Fresh Fire Church
      </Link>
      
      {/* DESKTOP NAVIGATION */}
      <ul className="hidden md:flex gap-1 items-center ios-icon-glass px-1 py-1 rounded-full border-white/5 relative z-10">
        {navLinks.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <li key={link.name}>
              <Link 
                to={link.path} 
                className={cn(
                  "text-sm font-medium px-5 py-2.5 rounded-full block transition-all duration-300",
                  isActive 
                    ? "bg-white/15 text-white shadow-inner border border-white/10" 
                    : "text-gray-300 hover:text-white hover:bg-white/5"
                )}
              >
                {link.name}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* MOBILE BURGER ICON */}
      <div 
        className="md:hidden cursor-pointer flex flex-col gap-1.5 z-20 relative p-2" 
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className={cn("w-6 h-[2px] bg-white rounded-md block transition-all duration-300", isOpen && "rotate-45 translate-y-2")}></span>
        <span className={cn("w-6 h-[2px] bg-white rounded-md block transition-all duration-300", isOpen && "opacity-0")}></span>
        <span className={cn("w-6 h-[2px] bg-white rounded-md block transition-all duration-300", isOpen && "-rotate-45 -translate-y-1.5")}></span>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      <ul className={`md:hidden relative z-10 ${isOpen ? 'flex flex-col gap-2 absolute top-[110%] right-0 mt-2 ios-glass p-5 w-64 origin-top-right border border-white/10 shadow-2xl' : 'hidden'}`}>
        {navLinks.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <li key={link.name} className="relative z-10">
              <Link 
                to={link.path} 
                onClick={() => setIsOpen(false)} 
                // FIXED: Changed to text-base and brighter text colors for readability
                className={`text-base font-semibold px-4 py-3 rounded-xl block transition-all ${
                  isActive 
                    ? 'bg-white/20 text-white shadow-[0_2px_10px_rgba(0,0,0,0.2)] border border-white/10' 
                    : 'text-gray-200 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </header>
  );
}