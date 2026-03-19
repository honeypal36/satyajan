import React, { useEffect } from 'react';
import { categories } from '../data/products';
import { ChevronRight } from 'lucide-react';

const Catalogue = () => {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-32 pb-24 bg-bg-main min-h-screen">
      <div className="container">
        <div className="text-center mb-16">
          <span className="text-primary font-bold uppercase tracking-wider text-sm mb-2 block">Our Full Catalogue</span>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-secondary">Premium Power Equipment & Energy Solutions</h1>
          <p className="text-text-muted max-w-2xl mx-auto">Explore our wide range of world-class power solutions designed for reliability and performance.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <div key={category.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border group flex flex-col h-full">
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={category.image} 
                  alt={category.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {category.tag && (
                  <div className="absolute top-4 right-4 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter">
                    {category.tag}
                  </div>
                )}
              </div>

              {/* Content Container */}
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-xl font-bold text-secondary group-hover:text-primary transition-colors">{category.title}</h3>
                </div>

                {/* Features List */}
                <ul className="space-y-3 mb-8 flex-grow">
                  {category.features.map((feature, index) => (
                    <li key={index} className="flex items-center justify-between text-sm text-text-muted pb-2 border-b border-border/50 last:border-0">
                      <span>{feature}</span>
                      {index % 2 === 0 && <span className="text-[10px] font-bold text-secondary uppercase opacity-70">Best Seller</span>}
                      {index % 3 === 2 && <span className="text-[10px] font-bold text-primary uppercase opacity-70">New</span>}
                    </li>
                  ))}
                </ul>

                {/* Button */}
                <button className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors group/btn">
                  Get Best Price Now
                  <ChevronRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Catalogue;
