import React, { useState, useEffect } from 'react';
import { Menu, X, Battery, Sun, Zap, Phone } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Products', href: '#products' },
    { name: 'Services', href: '#services' },
    { name: 'About Us', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass shadow-md py-4' : 'bg-transparent py-6'}`}>
      <div className="container flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-primary p-1.5 rounded-lg">
            <Zap size={24} color="white" fill="white" />
          </div>
          <div>
            <h1 className={`text-xl font-bold tracking-tight m-0 leading-none ${scrolled ? 'text-secondary' : 'text-white'}`}>
              PSF <span className="text-primary">Power</span>
            </h1>
            <p className={`text-xs leading-none mt-1 ${scrolled ? 'text-muted' : 'text-gray-300'}`}>Power Solutions Factory</p>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`font-semibold hover:text-primary transition-colors ${scrolled ? 'text-secondary' : 'text-white'}`}
            >
              {link.name}
            </a>
          ))}
          <button className="btn btn-primary">
            <Phone size={18} />
            Get Best Price
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-secondary" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-border p-6 shadow-xl animate-fade-in">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-lg font-medium" onClick={() => setIsOpen(false)}>
                {link.name}
              </a>
            ))}
            <button className="btn btn-primary w-full justify-center">
              Get Best Price
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
