import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { NAV_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
               <div className="bg-primary-600 text-white p-1 rounded-md">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
               </div>
              <span className="text-xl font-bold text-slate-900">Lumina<span className="text-primary-600">Dental</span></span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              Providing top-quality dental care in a comfortable and friendly environment. Your smile is our top priority.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-primary-600 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-primary-600 transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-primary-600 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-primary-600 transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-600">
               {NAV_LINKS.map(link => (
                 <li key={link.name}><a href={link.href} className="hover:text-primary-600 transition-colors">{link.name}</a></li>
               ))}
            </ul>
          </div>

          <div>
             <h4 className="font-bold text-slate-900 mb-4">Services</h4>
             <ul className="space-y-2 text-sm text-slate-600">
               <li><a href="#services" className="hover:text-primary-600 transition-colors">General Dentistry</a></li>
               <li><a href="#services" className="hover:text-primary-600 transition-colors">Cosmetic Dentistry</a></li>
               <li><a href="#services" className="hover:text-primary-600 transition-colors">Orthodontics</a></li>
               <li><a href="#services" className="hover:text-primary-600 transition-colors">Pediatric Care</a></li>
               <li><a href="#services" className="hover:text-primary-600 transition-colors">Dental Implants</a></li>
             </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-4">Working Hours</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li className="flex justify-between"><span>Mon - Fri</span> <span>8:00 AM - 6:00 PM</span></li>
              <li className="flex justify-between"><span>Saturday</span> <span>9:00 AM - 2:00 PM</span></li>
              <li className="flex justify-between"><span>Sunday</span> <span>Closed</span></li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center text-sm text-slate-400">
          <p>&copy; {new Date().getFullYear()} Lumina Dental Care. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-slate-600">Privacy Policy</a>
            <a href="#" className="hover:text-slate-600">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;