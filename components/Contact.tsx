import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Abstract shapes */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary-900/20 skew-x-12 transform origin-top-right"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div>
            <h2 className="text-primary-400 font-semibold tracking-wide uppercase text-sm mb-3">Contact Us</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">Schedule Your Visit Today</h3>
            <p className="text-slate-300 mb-10 max-w-lg">
              Ready to achieve the smile you've always wanted? Fill out the form or give us a call. We look forward to welcoming you to the Lumina family.
            </p>

            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-slate-800 p-3 rounded-lg mr-4 text-primary-400">
                  <Phone size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-white">Phone</h5>
                  <p className="text-slate-400">(555) 123-4567</p>
                  <p className="text-xs text-slate-500 mt-1">Mon-Fri 8am-6pm</p>
                </div>
              </div>

              <div className="flex items-start">
                 <div className="bg-slate-800 p-3 rounded-lg mr-4 text-primary-400">
                  <Mail size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-white">Email</h5>
                  <p className="text-slate-400">hello@luminadental.com</p>
                </div>
              </div>

              <div className="flex items-start">
                 <div className="bg-slate-800 p-3 rounded-lg mr-4 text-primary-400">
                  <MapPin size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-white">Location</h5>
                  <p className="text-slate-400">123 Smile Boulevard, Suite 101<br/>Wellness City, WC 90210</p>
                </div>
              </div>
            </div>

            {/* Simulated Map */}
            <div className="mt-10 h-48 w-full bg-slate-800 rounded-xl overflow-hidden relative group">
               <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800" alt="Map Location" className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
               <div className="absolute inset-0 flex items-center justify-center">
                  <span className="bg-slate-900/80 px-4 py-2 rounded text-sm text-slate-300 flex items-center gap-2">
                    <MapPin size={16} /> View on Google Maps
                  </span>
               </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 md:p-10 shadow-2xl text-slate-900">
            <h4 className="text-2xl font-bold mb-6">Book Online</h4>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" placeholder="Doe" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                <input type="email" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" placeholder="john@example.com" />
              </div>

               <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Service Interested In</label>
                <select className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-white">
                  <option>General Checkup</option>
                  <option>Teeth Whitening</option>
                  <option>Orthodontics</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Message (Optional)</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" placeholder="Tell us about your needs..."></textarea>
              </div>

              <button type="submit" className="w-full bg-primary-600 text-white font-bold py-4 rounded-lg hover:bg-primary-700 transition-colors shadow-lg mt-2">
                Request Appointment
              </button>
              
              <p className="text-center text-xs text-slate-500 mt-4">
                By submitting this form, you agree to our privacy policy.
              </p>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;