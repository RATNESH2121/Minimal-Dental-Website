import React from 'react';

const Gallery: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <h2 className="text-primary-600 font-semibold tracking-wide uppercase text-sm mb-3">Our Clinic</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900">A Relaxing Environment</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-[600px] md:h-[500px]">
            {/* Large item */}
            <div className="md:col-span-2 md:row-span-2 rounded-2xl overflow-hidden shadow-lg group relative cursor-pointer border border-slate-100">
                <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800" alt="Clinic Interior" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-primary-900/10 group-hover:bg-primary-900/0 transition-colors"></div>
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg text-xs font-semibold text-slate-700 shadow-sm">Main Reception</div>
            </div>
            {/* Small items */}
            <div className="rounded-2xl overflow-hidden shadow-md group relative cursor-pointer border border-slate-100">
                <img src="https://images.unsplash.com/photo-1588776814546-1ffcf4722e63?auto=format&fit=crop&q=80&w=400" alt="Dental Tools" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg text-xs font-semibold text-slate-700 shadow-sm">Advanced Tech</div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-md group relative cursor-pointer border border-slate-100">
                <img src="https://images.unsplash.com/photo-1609840114035-1c29046a8af3?auto=format&fit=crop&q=80&w=400" alt="Patient Smile" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg text-xs font-semibold text-slate-700 shadow-sm">Happy Patients</div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-md group relative cursor-pointer md:col-span-2 border border-slate-100">
                 <img src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800" alt="Equipment" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                 <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg text-xs font-semibold text-slate-700 shadow-sm">Sterile Equipment</div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;