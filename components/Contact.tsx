import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="pt-[60px] pb-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Abstract shapes */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary-900/20 skew-x-12 transform origin-top-right"></div>

      <div className="max-w-7xl mx-auto px-10 sm:px-6 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          <div>
            <h2 className="text-primary-400 font-semibold tracking-wide uppercase text-sm mb-3">Contact Us</h2>
            <h3 className="text-h2 text-white mb-6">Schedule Your Visit Today</h3>
            <p className="text-base text-slate-300 mb-10 max-w-lg">
              Ready to achieve the smile you've always wanted? Fill out the form or give us a call. We look forward to welcoming you to the Lumina family.
            </p>

            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-slate-800 p-3 rounded-lg mr-4 text-primary-400">
                  <Phone size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-white">Phone</h5>
                  <p className="text-slate-400">+91 98765 43210</p>
                  <p className="text-xs text-slate-500 mt-1">Mon-Sat 10am-8pm</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-slate-800 p-3 rounded-lg mr-4 text-primary-400">
                  <Mail size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-white">Email</h5>
                  <p className="text-slate-400">contact@luminadental.in</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-slate-800 p-3 rounded-lg mr-4 text-primary-400">
                  <MapPin size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-white">Location</h5>
                  <p className="text-slate-400">42, Park Street, Suite 5<br />Kolkata, West Bengal 700016</p>
                </div>
              </div>
            </div>

            {/* Simulated Map - High Resolution */}
            <div className="mt-10 h-48 w-full bg-slate-800 rounded-xl overflow-hidden relative group">
              <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=90&w=1200" alt="Map Location showing dental clinic address" className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="bg-slate-900/80 px-4 py-2 rounded text-sm text-slate-300 flex items-center gap-2">
                  <MapPin size={16} /> View on Google Maps
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 md:p-10 text-slate-900" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
            <h4 className="text-h3 text-slate-900 mb-6">Book Online</h4>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-slate-700 mb-2">First Name</label>
                  <input
                    id="firstName"
                    type="text"
                    className="w-full h-12 px-4 rounded-lg border-2 border-slate-300 focus:border-[#00d4bd] focus:ring-2 focus:ring-primary-500/20 outline-none transition-all duration-200 bg-white"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-slate-700 mb-2">Last Name</label>
                  <input
                    id="lastName"
                    type="text"
                    className="w-full h-12 px-4 rounded-lg border-2 border-slate-300 focus:border-[#00d4bd] focus:ring-2 focus:ring-primary-500/20 outline-none transition-all duration-200 bg-white"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                <input
                  id="email"
                  type="email"
                  className="w-full h-12 px-4 rounded-lg border-2 border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-white"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-medium text-slate-700 mb-2">Service Interested In</label>
                <select
                  id="service"
                  className="w-full h-12 px-4 rounded-lg border-2 border-slate-300 focus:border-[#00d4bd] focus:ring-2 focus:ring-primary-500/20 outline-none transition-all duration-200 bg-white appearance-none cursor-pointer"
                >
                  <option>General Checkup</option>
                  <option>Teeth Whitening</option>
                  <option>Orthodontics</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Message (Optional)</label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full min-h-[120px] px-4 py-3 rounded-lg border-2 border-slate-300 focus:border-[#00d4bd] focus:ring-2 focus:ring-primary-500/20 outline-none transition-all duration-200 resize-y bg-white"
                  placeholder="Tell us about your needs..."
                ></textarea>
              </div>

              <button type="submit" className="w-full bg-primary-500 text-white font-semibold h-14 rounded-lg hover:bg-primary-600 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-100">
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