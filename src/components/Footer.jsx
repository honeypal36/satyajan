import React from 'react';
import { Mail, Phone, MapPin, Zap, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-secondary text-white pt-20 pb-10">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Col */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-2 rounded-lg">
                <Zap size={24} fill="white" color="white" />
              </div>
              <h2 className="text-2xl font-bold text-white m-0">PSF <span className="text-primary">Power</span></h2>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Leading manufacturer of high-quality power backup systems and solar energy solutions. 
              Certified for excellence and reliability since 2008.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-primary transition-colors"><Facebook size={18} /></a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-primary transition-colors"><Twitter size={18} /></a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-primary transition-colors"><Linkedin size={18} /></a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-primary transition-colors"><Instagram size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-primary/30 pb-2 inline-block">Quick Links</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-primary">Home</a></li>
              <li><a href="#about" className="hover:text-primary">About Us</a></li>
              <li><a href="#products" className="hover:text-primary">Product Range</a></li>
              <li><a href="#services" className="hover:text-primary">Services</a></li>
              <li><a href="#contact" className="hover:text-primary">Contact Us</a></li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-primary/30 pb-2 inline-block">Products</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-primary">Home Inverters</a></li>
              <li><a href="#" className="hover:text-primary">Tubular Batteries</a></li>
              <li><a href="#" className="hover:text-primary">Online UPS</a></li>
              <li><a href="#" className="hover:text-primary">Solar Panels</a></li>
              <li><a href="#" className="hover:text-primary">Industrial Power</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-primary/30 pb-2 inline-block">Get In Touch</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex gap-3">
                <Phone size={18} className="text-primary shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex gap-3">
                <Mail size={18} className="text-primary shrink-0" />
                <span>sales@psfpower.com</span>
              </li>
              <li className="flex gap-3">
                <MapPin size={18} className="text-primary shrink-0" />
                <span>Phase II, Industrial Area, <br />Himalayan City, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-10 flex flex-col md:row justify-between items-center text-sm text-gray-500 gap-4">
          <p>© 2026 Power Solutions Factory. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
