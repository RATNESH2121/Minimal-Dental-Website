import React from 'react';
import { FEATURES } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-10 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          <div className="relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary-200 rounded-full blur-2xl opacity-60"></div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-blue-200 rounded-full blur-2xl opacity-60"></div>
            <div className="relative rounded-xl overflow-hidden shadow-2xl border-4 border-white">
              {/* Modern Clinic Interior */}
              {/* Modern Clinic Interior */}
              <img src="/images/treatment_room.png" alt="Modern Dental Clinic Interior" className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]" />
            </div>
            {/* Experience Badge - Increased 20% */}
            <div className="absolute bottom-10 -right-6 lg:-right-10 bg-white p-7 rounded-xl shadow-xl max-w-xs border border-slate-100 hidden sm:block scale-110">
              <p className="text-5xl font-bold text-primary-500 mb-1">15+</p>
              <p className="text-base font-semibold text-[#1A1A2E] uppercase tracking-wide">Years of Experience</p>
            </div>
          </div>

          <div>
            <h2 className="text-primary-500 font-semibold tracking-wide uppercase text-sm mb-3">About Us</h2>
            <h3 className="text-h2 text-[#1A1A2E] mb-6">Modern Dentistry with a Personal Touch</h3>
            <p className="text-base text-[#4A4A68] mb-6 leading-relaxed">
              At Lumina Dental, we believe that a visit to the dentist should be a positive, empowering experience. Founded by Dr. Priya Sharma, our clinic was built on the philosophy that advanced technology and compassionate care go hand-in-hand.
            </p>
            <p className="text-base text-[#4A4A68] mb-10 leading-relaxed">
              We've designed our space to be a calming oasis, removed from the clinical feel of traditional offices. Your comfort is our priority from the moment you walk through the door.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {FEATURES.map((feature, idx) => (
                <div key={idx} className="flex items-start">
                  <div className="flex-shrink-0 p-2 bg-white rounded-lg shadow-sm text-primary-600 mr-4">
                    {feature.icon}
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 text-sm">{feature.title}</h5>
                    <p className="text-xs text-slate-500 mt-1">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <a href="#doctor" className="inline-block bg-slate-900 text-white px-8 py-3 rounded-full font-medium hover:bg-slate-800 transition-colors shadow-lg">
                Meet The Team
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;