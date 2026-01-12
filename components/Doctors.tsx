import React from 'react';
import { Linkedin, Twitter } from 'lucide-react';

const TEAM = [
  {
    name: 'Dr. Priya Sharma',
    role: 'Chief Dentist',
    image: '/images/doctor2.png',
    bio: 'With over 15 years of experience, Dr. Sharma specializes in cosmetic and restorative dentistry.',
  },
  {
    name: 'Dr. Arjun Mehta',
    role: 'Orthodontist',
    image: '/images/doctor3.png',
    bio: 'Expert in Invisalign and traditional braces, dedicated to creating perfect smiles for all ages.',
  },
  {
    name: 'Dr. Rohan Gupta',
    role: 'Senior Dentist',
    image: '/images/doctor1.png',
    bio: 'Passionate about preventative care and patient education to ensure long-term oral health.',
  }
];

const Doctors: React.FC = () => {
  return (
    <section id="doctor" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-10 sm:px-6 lg:px-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary-600 font-semibold tracking-wide uppercase text-sm mb-3">Our Team</h2>
          <h3 className="text-h2 text-slate-900 mb-6">Meet Your Specialists</h3>
          <p className="text-base text-slate-600">
            Our highly skilled team of professionals is dedicated to providing you with the best possible dental care in a friendly atmosphere.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TEAM.map((member, idx) => (
            <div key={idx} className="group relative flex flex-col rounded-xl overflow-hidden shadow-md border border-slate-100 bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 opacity-0 animate-fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className="aspect-[3/4] overflow-hidden bg-slate-100">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 bg-white relative flex-grow flex flex-col">
                <div className="absolute -top-6 right-6 bg-primary-500 text-white p-3 rounded-xl shadow-lg transform rotate-3 group-hover:rotate-0 group-hover:scale-110 transition-all duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h4 className="text-h3 text-[#1A1A2E] mb-1">{member.name}</h4>
                <p className="text-primary-500 font-medium text-base mb-4">{member.role}</p>
                <p className="text-base text-[#4A4A68] leading-relaxed mb-6 flex-grow">
                  {member.bio}
                </p>
                <div className="flex space-x-4 border-t border-slate-100 pt-4">
                  <a href="#" className="text-slate-400 hover:text-primary-500 transition-colors" aria-label="Twitter">
                    <Twitter size={18} />
                  </a>
                  <a href="#" className="text-slate-400 hover:text-primary-500 transition-colors" aria-label="LinkedIn">
                    <Linkedin size={18} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Doctors;