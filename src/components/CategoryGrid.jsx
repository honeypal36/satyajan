import React from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../data/products';
import { ChevronRight, ArrowRight } from 'lucide-react';

const CategoryGrid = () => {
  return (
    <section id="products" className="section-padding bg-bg-main">
      <div className="container">
        <div className="mb-16 flex flex-col items-center text-center w-full">
          <div className="max-w-3xl mx-auto">
            <span className="text-primary font-bold uppercase tracking-wider text-sm mb-2 block text-center">Our Product Range</span>
            <h2 className="text-4xl font-bold mb-4 text-center">Premium Power Equipment & Energy Solutions</h2>
            <p className="text-text-muted text-center max-w-2xl mx-auto">Explore our comprehensive range of high-quality inverters, batteries, UPS systems, and solar products designed for reliability and performance.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.slice(0, 3).map((category) => (
            <div key={category.id} className="group bg-bg-surface rounded-2xl overflow-hidden shadow-md border border-border hover:shadow-xl transition-all duration-300">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={category.image} 
                  alt={category.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent opacity-60"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-2xl font-bold mb-1">{category.title}</h3>
                  <p className="text-sm text-gray-200">{category.description}</p>
                </div>
              </div>
              
              <div className="p-6">
                <ul className="space-y-3 mb-8">
                  {category.features.map((feature, idx) => (
                    <li key={idx} className="flex justify-between items-center text-sm">
                      <span className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                        {feature}
                      </span>
                      {idx % 2 === 0 && (
                        <span className="bg-bg-main text-[10px] font-bold px-2 py-0.5 rounded-full border border-border text-text-muted uppercase tracking-tighter">
                          {idx === 0 ? "Best Seller" : "New"}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
                
                <button className="w-full btn btn-primary justify-center group-hover:scale-[1.02]">
                  Get Best Price Now
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link to="/catalogue" className="btn btn-outline inline-flex items-center gap-2">
            View All Products
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;
