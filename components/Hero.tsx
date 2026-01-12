import React from 'react';
import { CalendarCheck, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-slate-50" style={{ backgroundImage: 'linear-gradient(135deg, rgba(0,0,0,0.02) 0%, rgba(0,0,0,0) 100%)' }}>
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-primary-100 blur-3xl opacity-50"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-72 h-72 rounded-full bg-blue-100 blur-3xl opacity-50"></div>

      <div className="max-w-7xl mx-auto px-10 sm:px-6 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* Text Content */}
          <div className="order-2 lg:order-1 space-y-8 text-center lg:text-left py-10">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold uppercase tracking-wide mb-2">
              <span className="w-2 h-2 rounded-full bg-primary-500 mr-2"></span>
              Taking New Patients
            </div>
            <h1 className="text-h1 text-[#1A1A2E]">
              A Better Life Starts With A <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-400">Beautiful Smile</span>
            </h1>
            <p className="text-hero-subheading text-[#4A4A68] max-w-xl mx-auto lg:mx-0">
              Experience world-class dental care in a relaxing environment. We combine advanced technology with a gentle touch to bring out your best smile.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#contact" className="inline-flex items-center justify-center px-8 h-12 min-h-[48px] text-base font-semibold text-white transition-all duration-300 bg-primary-500 rounded-full hover:bg-primary-600 shadow-lg hover:shadow-xl hover:shadow-primary-500/30 hover:scale-[1.02] active:scale-100">
                <CalendarCheck className="w-5 h-5 mr-2" />
                Book Your Visit
              </a>
              <a href="#services" className="inline-flex items-center justify-center px-8 h-12 min-h-[48px] text-base font-semibold text-slate-700 transition-all duration-300 bg-white border-2 border-slate-200 rounded-full hover:bg-slate-50 hover:text-primary-600 hover:border-primary-300 hover:scale-[1.02] active:scale-100">
                Our Services
                <ArrowRight className="w-5 h-5 ml-2" />
              </a>
            </div>

            <div className="pt-6 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-slate-600 font-medium">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {/* Patient Avatars - Real looking placeholders */}
                  <img className="w-8 h-8 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100" alt="Patient" />
                  <img className="w-8 h-8 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100" alt="Patient" />
                  <img className="w-8 h-8 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1554151228-14d9def656ec?auto=format&fit=crop&q=80&w=100" alt="Patient" />
                </div>
                <span>500+ Happy Patients</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-yellow-400">★★★★★</span>
                <span>4.9/5 Rating</span>
              </div>
            </div>
          </div>

          {/* Image Content */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] lg:aspect-square group border-4 border-white">
              {/* Professional Dentist Image */}
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800"
                alt="Dr. Sharma treating a patient"
                className="object-cover w-full h-full transform transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/40 to-transparent"></div>

              {/* Floating Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-white/20">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Dr. Priya Sharma</p>
                    <p className="text-xs text-slate-500">Lead Dentist & Surgeon</p>
                  </div>
                  <div className="h-10 w-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;