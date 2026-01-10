import React from 'react';
import * as LucideIcons from 'lucide-react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary-600 font-semibold tracking-wide uppercase text-sm mb-3">Our Expertise</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Comprehensive Care for Your Smile</h3>
          <p className="text-lg text-slate-600">
            We offer a full range of dental treatments using the latest technology to ensure your visit is comfortable and effective.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => {
            // Dynamically access icon component
            const IconComponent = (LucideIcons as any)[service.icon];

            return (
              <div key={service.id} className="group p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-primary-100 hover:bg-white hover:shadow-xl transition-all duration-300">
                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                  {IconComponent && <IconComponent size={28} strokeWidth={2} />}
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-primary-600 transition-colors">{service.title}</h4>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {service.description}
                </p>
                <div className="mt-6 pt-6 border-t border-slate-100">
                  <a href="#contact" className="text-sm font-semibold text-primary-600 hover:text-primary-700 inline-flex items-center">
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
