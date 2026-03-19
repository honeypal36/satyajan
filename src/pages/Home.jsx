import React from 'react';
import Hero from '../components/Hero';
import CategoryGrid from '../components/CategoryGrid';
import { Shield, Award, Wrench, Clock, CheckCircle2, ArrowRight } from 'lucide-react';

const Home = () => {
  return (
    <main>
      {/* Full Hero Section */}
      <Hero />

      {/* Categories Section */}
      <CategoryGrid />

      {/* Services / Why Choose Us Section */}
      <section id="services" className="section-padding bg-bg-surface border-y border-border">
        <div className="container">
          <div className="mb-16 flex flex-col items-center text-center w-full">
            <div className="max-w-3xl mx-auto">
              <span className="text-primary font-bold uppercase tracking-wider text-sm mb-2 block text-center">Why Choose PSF?</span>
              <h2 className="text-4xl font-bold mb-4 text-center">Manufacturer Excellence & Reliability</h2>
              <p className="text-text-muted text-center max-w-2xl mx-auto">We don't just sell products; we provide peace of mind through engineering excellence and dedicated support network.</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-8 rounded-2xl border border-border hover:border-primary transition-colors text-center group cursor-pointer">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary transition-colors">
                <Shield size={32} className="text-primary group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Superior Quality</h3>
              <p className="text-text-muted text-sm">Industrial grade materials and rigorous testing for maximum safety.</p>
            </div>

            <div className="p-8 rounded-2xl border border-border hover:border-primary transition-colors text-center group cursor-pointer">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary transition-colors">
                <Award size={32} className="text-primary group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">ISO Certified</h3>
              <p className="text-text-muted text-sm">Global standards of manufacturing and management excellence.</p>
            </div>

            <div className="p-8 rounded-2xl border border-border hover:border-primary transition-colors text-center group cursor-pointer">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary transition-colors">
                <Wrench size={32} className="text-primary group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Expert Support</h3>
              <p className="text-text-muted text-sm">Dedicated technician network across the country for prompt service.</p>
            </div>

            <div className="p-8 rounded-2xl border border-border hover:border-primary transition-colors text-center group cursor-pointer">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary transition-colors">
                <Clock size={32} className="text-primary group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">24/7 Reliability</h3>
              <p className="text-text-muted text-sm">Seamless performance even in the most demanding power conditions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding bg-bg-main overflow-hidden">
        <div className="container">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
                <img src="/images/hero-bg.jpg" alt="PSF Factory" className="w-full h-[500px] object-cover" />
              </div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-primary/10 rounded-full blur-3xl z-0"></div>
              
              <div className="absolute bottom-8 left-8 glass p-6 rounded-2xl border border-white/30 shadow-lg z-20">
                <p className="text-4xl font-bold text-secondary">2008</p>
                <p className="text-sm text-text-muted">Established in</p>
              </div>
            </div>
            
            <div className="lg:w-1/2">
              <span className="text-primary font-bold uppercase tracking-wider text-sm mb-2 block">Our Story</span>
              <h2 className="text-4xl font-bold mb-6">Pioneering Power Solutions for Over a Decade</h2>
              <p className="text-text-muted mb-6 leading-relaxed">
                Power Solutions Factory (PSF) started with a simple mission: to provide reliable power backup to every household and industry. Today, we are one of the fastest-growing manufacturers in the electrical components space.
              </p>
              <p className="text-text-muted mb-8 leading-relaxed">
                Our state-of-the-art manufacturing facility combines advanced engineering with sustainable practices. We don't just build products; we build trust through performance.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                <div className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-primary shrink-0 mt-1" />
                  <span className="font-semibold">Advanced R&D</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-primary shrink-0 mt-1" />
                  <span className="font-semibold">Eco Manufacturing</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-primary shrink-0 mt-1" />
                  <span className="font-semibold">Global Distribution</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="text-primary shrink-0 mt-1" />
                  <span className="font-semibold">Custom Solutions</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-10">
                <button className="btn btn-primary px-8 py-4" style={{ width: 'fit-content' }}>
                  Download Catalogue
                  <ArrowRight size={18} />
                </button>
                <button className="btn btn-outline px-8 py-4" style={{ width: 'fit-content' }}>
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lead Generation CTA */}
      <section id="contact" className="section-padding py-24">
        <div className="container">
          <div className="bg-secondary rounded-3xl p-12 md:p-24 relative overflow-hidden text-center text-white shadow-2xl">
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Ready to Empower Your Business?</h2>
              <p className="text-xl text-gray-300 mb-12">
                Join our network of 500+ successful dealers. Get the best dealer pricing and marketing support directly from the factory.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center mt-12">
                <button className="btn btn-primary px-12 py-5 text-xl font-bold" style={{ width: 'fit-content' }}>
                  Become a Dealer
                </button>
                <button className="btn bg-white/10 border border-white/20 px-12 py-5 text-xl font-bold hover:bg-white/20" style={{ width: 'fit-content' }}>
                  Contact Sales
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
