import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-height-screen flex items-center pt-24 overflow-hidden" style={{ minHeight: '90vh' }}>
      {/* Background with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ 
          backgroundImage: 'url("/images/hero-bg.jpg")',
          filter: 'brightness(0.35)'
        }}
      />
      
      <div className="container relative z-10 text-center">
        <div className="max-w-4xl mx-auto animate-fade-in flex flex-col items-center">

          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight" style={{ textShadow: '0 4px 12px rgba(0,0,0,0.3)' }}>
            High-Performance <br />
            <span className="text-primary">Reliability</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 mb- aggregation-8 leading-relaxed max-w-2xl mx-auto" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>
            Powering Tomorrow, Today. We manufacture world-class inverters, batteries, and solar solutions tailored for unmatched durability and performance.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center">
            <Link to="/catalogue" className="btn btn-primary px-10 py-4 text-lg" style={{ width: 'fit-content' }}>
              View Product Range
              <ArrowRight size={20} />
            </Link>
            <button className="btn bg-white/10 backdrop-blur-md border border-white/30 text-white px-10 py-4 text-lg hover:bg-white/20" style={{ width: 'fit-content' }}>
              Get Best Price Now
            </button>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-8 md:gap-16 border-t border-white/10 pt-8 w-full max-w-2xl">
            <div className="text-center">
              <p className="text-3xl font-bold text-white">15+</p>
              <p className="text-sm text-gray-400">Years Experience</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-white">500+</p>
              <p className="text-sm text-gray-400">Trusted Dealers</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-white">1M+</p>
              <p className="text-sm text-gray-400">Happy Customers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
