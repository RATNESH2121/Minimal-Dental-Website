import React from 'react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const updatedTestimonials = [
  {
    ...TESTIMONIALS[0],
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100'
  },
  {
    ...TESTIMONIALS[1],
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100'
  },
  {
    ...TESTIMONIALS[2],
    image: 'https://images.unsplash.com/photo-1554151228-14d9def656ec?auto=format&fit=crop&q=80&w=100'
  }
];

const Testimonials: React.FC = () => {
  return (
    <section id="reviews" className="py-20 bg-white relative">
       {/* Decorative bg */}
       <div className="absolute top-0 left-0 w-full h-1/2 bg-slate-50 -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-2xl">
            <h2 className="text-primary-600 font-semibold tracking-wide uppercase text-sm mb-3">Patient Stories</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900">What Our Patients Say</h3>
          </div>
          <div className="hidden md:block">
            <a href="#" className="text-primary-600 font-medium hover:underline">Read all 500+ reviews &rarr;</a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {updatedTestimonials.map((t) => (
            <div key={t.id} className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 flex flex-col h-full relative group hover:-translate-y-1 transition-transform duration-300">
              <Quote className="absolute top-6 right-6 text-primary-100 w-10 h-10 group-hover:text-primary-200 transition-colors" />
              
              <div className="flex items-center space-x-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              <p className="text-slate-600 mb-8 flex-grow italic leading-relaxed">"{t.comment}"</p>

              <div className="flex items-center mt-auto">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover mr-4 ring-2 ring-primary-100" />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{t.name}</h4>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
            <a href="#" className="text-primary-600 font-medium hover:underline">Read all 500+ reviews &rarr;</a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;