import { Link } from 'react-router-dom';
import { Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 py-10 md:py-12 border-t border-stone-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 mb-8 md:mb-12">
          <div>
            <h3 className="text-xl md:text-2xl font-serif font-bold text-white mb-3 md:mb-4">Dr. Mishra's</h3>
            <p className="text-stone-400 max-w-xs text-sm md:text-base mb-6">
              Providing exceptional dental care with a gentle touch in Shahdol, Madhya Pradesh.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/dr.satish.mishra" target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-pink-500 transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://www.facebook.com/profile.php?id=100001369078597&ref=NONE_ig_profile_ac" target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-blue-500 transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-base md:text-lg font-bold text-white mb-3 md:mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm md:text-base">
              <li><Link to="/" className="hover:text-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-sm px-1 transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-sm px-1 transition-colors">About Us</Link></li>
              <li><Link to="/gallery" className="hover:text-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-sm px-1 transition-colors">Clinical Gallery</Link></li>
              <li><Link to="/experience" className="hover:text-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-sm px-1 transition-colors">Patient Experience</Link></li>
              <li><Link to="/services" className="hover:text-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-sm px-1 transition-colors">Our Services</Link></li>
              <li><Link to="/contact" className="hover:text-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-sm px-1 transition-colors">Contact & Location</Link></li>
            </ul>
          </div>
          <div className="sm:col-span-2 lg:col-span-1">
            <h4 className="text-base md:text-lg font-bold text-white mb-3 md:mb-4">Contact</h4>
            <ul className="space-y-2 text-sm md:text-base">
              <li><a href="tel:+918963911777" className="hover:text-teal-400 transition-colors">8963911777</a></li>
              <li>
                <a 
                  href="https://maps.app.goo.gl/HLUmTkn2w8da1XwZ7" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-teal-400 transition-colors block"
                >
                  In front Of Shoe Mall, Amarkantak Road<br />
                  Burhar, Shahdol, MP
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-6 md:pt-8 border-t border-stone-800 text-center text-xs md:text-sm text-stone-500">
          <p>&copy; {new Date().getFullYear()} Dr. Mishra's Dental Clinic. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
