import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaYoutube, FaTiktok } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-[#050506] pt-20 pb-8 px-[5%] border-t border-white/5 relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-6xl mx-auto mb-15">
        
        {/* Brand Column */}
        <div>
          <Link to="/" className="text-white text-xl font-bold mb-4 block hover:text-gray-300 transition-colors">Fresh Fire Church</Link>
          <p className="text-gray-400 text-sm leading-relaxed mb-5 max-w-[300px]">
            Igniting a passion for Christ in a vibrant generation. Join us as we worship, learn, and grow together.
          </p>
          <div className="flex gap-3">
            <a href="#" className="w-10 h-10 ios-icon-glass text-white"><FaFacebookF className="relative z-10" /></a>
            <a href="#" className="w-10 h-10 ios-icon-glass text-white"><FaInstagram className="relative z-10" /></a>
            <a href="#" className="w-10 h-10 ios-icon-glass text-white"><FaYoutube className="relative z-10" /></a>
            <a href="#" className="w-10 h-10 ios-icon-glass text-white"><FaTiktok className="relative z-10" /></a>
          </div>
        </div>

        {/* Explore Links */}
        <div>
          <h4 className="text-white text-lg font-semibold mb-5">Explore</h4>
          <ul className="flex flex-col gap-3">
            <li><a href="#about" className="inline-block text-gray-400 hover:text-white hover:translate-x-1 transition-all">About Us</a></li>
            <li><a href="#sermons" className="inline-block text-gray-400 hover:text-white hover:translate-x-1 transition-all">Sermons</a></li>
            <li><Link to="https://firstlovemusic.org/" className="inline-block text-gray-400 hover:text-white hover:translate-x-1 transition-all">Music</Link></li>
            <li><a href="#campaigns" className="inline-block text-gray-400 hover:text-white hover:translate-x-1 transition-all">Campaigns</a></li>
          </ul>
        </div>

        {/* Connect Links */}
        <div>
          <h4 className="text-white text-lg font-semibold mb-5">Connect</h4>
          <ul className="flex flex-col gap-3">
            <li><Link to="/connect" className="inline-block text-gray-400 hover:text-white hover:translate-x-1 transition-all">Contact Us</Link></li>
            <li><Link to="/locations" className="inline-block text-gray-400 hover:text-white hover:translate-x-1 transition-all">Locations</Link></li>
            <li><Link to="/give" className="inline-block text-gray-400 hover:text-white hover:translate-x-1 transition-all">Give</Link></li>
            <li><Link to="/get-involved" className="inline-block text-gray-400 hover:text-white hover:translate-x-1 transition-all">Volunteer</Link></li>
          </ul>
        </div>

        {/* Visit Us */}
        <div>
          <h4 className="text-white text-lg font-semibold mb-5">Visit Us</h4>
          <p className="text-gray-400 text-sm mb-2 cursor-default">East Legon, Accra<br />Ghana</p>
          <a href="mailto:info@freshfire.com" className="text-gray-400 text-sm hover:text-white transition-colors">info@freshfire.com</a>
        </div>
      </div>

      <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center max-w-6xl mx-auto gap-5">
        <p className="text-gray-500 text-sm">© 2026 Fresh Fire Church. All Rights Reserved.</p>
        
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
          className="px-6 py-2.5 text-sm font-medium text-white rounded-full ios-glass hover:-translate-y-1 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
        >
          <span className="relative z-10">↑ Top</span>
        </button>
      </div>
    </footer>
  );
}