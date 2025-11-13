import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Mail } from "lucide-react";
import { LuRotate3D } from "react-icons/lu"; 

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-green-900 to-blue-500 text-gray-100 py-12 px-6 rounded-xl mt-20 shadow-inner">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">

       
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <img
              src="https://i.ibb.co/5XR8y69p/logo-4.jpg"
              alt="KrishiLink Logo"
              className="w-10 h-10 rounded-full border-2 border-white"
            />
            <span className="text-2xl font-bold">KrishiLink</span>
          </div>
          <ul className="space-y-2">
            <li><Link to="/all-crops" className="hover:text-yellow-300 transition">All Crops</Link></li>
            <li><Link to="/add-crop" className="hover:text-yellow-300 transition">Add Crop</Link></li>
            <li><Link to="/profile" className="hover:text-yellow-300 transition">Profile</Link></li>
            <li><Link to="/auth/login" className="hover:text-yellow-300 transition">Login</Link></li>
          </ul>
        </div>

       
        <div className="space-y-4">
          <h3 className="text-lg font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-white">Resources</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-yellow-300 transition">Agro News</Link></li>
            <li><Link to="/" className="hover:text-yellow-300 transition">Guides</Link></li>
            <li><Link to="/" className="hover:text-yellow-300 transition">Farming Tips</Link></li>
            <li><Link to="/resources" className="hover:text-yellow-300 transition">Resources</Link></li>
          </ul>
        </div>


        <div className="space-y-4">
          <h3 className="text-lg font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-white">Community</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-red-300 transition">Discussion Forums</Link></li>
            <li><Link to="/" className="hover:text-yellow-500 transition">Farmer Groups</Link></li>
            <li><Link to="/" className="hover:text-yellow-300 transition">Events & Workshops</Link></li>
            <li><Link to="/" className="hover:text-yellow-900 transition">Leaderboard</Link></li>
          </ul>
        </div>

        
        <div className="space-y-4">
          <h3 className="text-lg font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-white">Connect With Us</h3>
          <div className="flex space-x-4 mb-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-500 transition">
              <Facebook size={24} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition">
              <Twitter size={24} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition">
              <Instagram size={24} />
            </a>
          </div>
          <a
            href="mailto:support@krishilink.com"
            className="flex items-center hover:text-yellow-300 transition"
          >
            <Mail size={18} className="mr-2" /> support@krishilink.com
          </a>
          <a>“No farmers, no food, no future.”</a>
        </div>
      </div>

    
      <div className="border-t border-white/30 mt-8 pt-6 text-center text-sm">
        <p>
          © {currentYear} KrishiLink. All Rights Reserved.
          <span className="ml-4">
            <Link to="/" className="hover:text-red-500 mr-3 transition">Privacy Policy</Link>
            <Link to="/" className="hover:text-yellow-300 transition">Terms of Service</Link>
          </span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;

