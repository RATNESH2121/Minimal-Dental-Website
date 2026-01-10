import React from 'react';
import { Linkedin, Twitter } from 'lucide-react';

const TEAM = [
  {
    name: 'Dr. Sarah Bennett',
    role: 'Chief Dentist',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
    bio: 'With over 15 years of experience, Dr. Bennett specializes in cosmetic and restorative dentistry.',
  },
  {
    name: 'Dr. Mark Lee',
    role: 'Orthodontist',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400',
    bio: 'Expert in Invisalign and traditional braces, dedicated to creating perfect smiles for all ages.',
  },
  {
    name: 'Jessica Wong',
    role: 'Lead Hygienist',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400',
    bio: 'Passionate about preventative care and patient education to ensure long-term oral health.',
  }
];

const Doctors: React.FC = () => {
  return (
    <section id="doctor" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary-600 font-semibold tracking-wide uppercase text-sm mb-3">Our Team</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Meet Your Specialists</h3>
          <p className="text-lg text-slate-600">
            Our highly skilled team of professionals is dedicated to providing you with the best possible dental care in a friendly atmosphere.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TEAM.map((member, idx) => (
            <div key={idx} className="group relative rounded-2xl overflow-hidden shadow-lg border border-slate-100 bg-slate-50 hover:shadow-xl transition-all duration-300">
              <div className="aspect-[4/5] overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 bg-white relative">
                <div className="absolute -top-6 right-6 bg-primary-600 text-white p-3 rounded-xl shadow-lg transform rotate-3 group-hover:rotate-0 transition-transform">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-1">{member.name}</h4>
                <p className="text-primary-600 font-medium text-sm mb-4">{member.role}</p>
                <p className="text-slate-500 text-sm leading-relaxed mb-6">
                  {member.bio}
                </p>
                <div className="flex space-x-4 border-t border-slate-100 pt-4">
                  <a href="#" className="text-slate-400 hover:text-primary-600 transition-colors">
                    <Twitter size={18} />
                  </a>
                  <a href="#" className="text-slate-400 hover:text-primary-600 transition-colors">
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