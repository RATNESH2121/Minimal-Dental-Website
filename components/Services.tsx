import React from 'react';
import * as LucideIcons from 'lucide-react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-white-custom">
      <div className="max-w-7xl mx-auto px-10 sm:px-6 lg:px-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary-600 font-semibold tracking-wide uppercase text-sm mb-3">Our Expertise</h2>
          <h3 className="text-h2 text-[#1A1A2E] mb-6">Comprehensive Care for Your Smile</h3>
          <p className="text-base text-[#4A4A68]">
            We offer a full range of dental treatments using the latest technology to ensure your visit is comfortable and effective.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service) => {
            // Dynamically access icon component
            const IconComponent = (LucideIcons as any)[service.icon];

            return (
              <div key={service.id} className="group flex flex-col p-6 rounded-2xl bg-white border border-slate-100 hover:border-primary-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 opacity-0 animate-fade-in">
                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center text-primary-500 mb-6 group-hover:scale-110 group-hover:bg-primary-200 transition-all duration-300">
                  {IconComponent && <IconComponent size={56} strokeWidth={2} />}
                </div>
                <h4 className="text-h3 text-[#1A1A2E] mb-3 group-hover:text-primary-500 transition-colors">{service.title}</h4>
                <p className="text-base text-[#4A4A68] leading-relaxed flex-grow mb-4">
                  {service.description}
                </p>
                <div className="mt-auto pt-4 border-t border-slate-100">
                  <a href="#contact" className="text-sm font-semibold text-primary-500 hover:text-primary-600 inline-flex items-center transition-colors">
                    Learn more <LucideIcons.ChevronRight size={16} className="ml-1" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
