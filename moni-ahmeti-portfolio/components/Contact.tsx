import React, { useState, useEffect } from 'react';
import { Send, Calendar, Mail, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: ''
  });

  // Prefill service if passed in URL hash
  useEffect(() => {
    const hash = window.location.hash;
    if (hash.includes('?service=')) {
      const serviceName = decodeURIComponent(hash.split('?service=')[1]);
      setFormData(prev => ({ ...prev, service: serviceName }));
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Integration logic would go here
    alert('Thank you for your message! I will get back to you within 24 hours.');
  };

  return (
    <section id="contact" className="py-24 bg-slate-950 relative">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-purple-900/10 to-transparent pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Let's Build Something Great</h2>
            <p className="text-slate-400 text-lg mb-8">
              Ready to start? Fill out the form or book a direct call to discuss your project needs. I typically reply within 2 hours.
            </p>
            
            <div className="space-y-6 mb-12">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center text-purple-400 border border-white/10">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="text-white font-semibold">Email Me</h4>
                  <p className="text-slate-400">hello@moniahmeti.com</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center text-purple-400 border border-white/10">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-white font-semibold">Location</h4>
                  <p className="text-slate-400">Remote / Global</p>
                </div>
              </div>
            </div>

            {/* Calendly Placeholder */}
            <div className="p-6 bg-slate-900 rounded-xl border border-white/10 border-l-4 border-l-purple-500">
              <div className="flex items-center gap-4 mb-4">
                <Calendar className="text-purple-400" />
                <h4 className="text-white font-bold text-lg">Prefer a meeting?</h4>
              </div>
              <p className="text-slate-400 mb-4 text-sm">Skip the email tag and schedule a free 15-minute discovery call.</p>
              <button className="bg-white text-slate-900 px-6 py-2 rounded-lg font-semibold hover:bg-purple-100 transition-colors w-full sm:w-auto">
                Schedule Call
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="glass-card p-8 rounded-2xl border border-white/10">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Name</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                <input 
                  type="email" 
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-300 mb-2">Service Interest</label>
              <input 
                  type="text"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  placeholder="e.g. Full Shopify Store Setup"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-300 mb-2">Project Details</label>
              <textarea 
                name="message"
                required
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all resize-none"
                placeholder="Tell me about your project goals, timeline, and budget..."
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-purple-900/30 transform hover:-translate-y-1"
            >
              Send Request
              <Send size={18} />
            </button>
          </form>

        </div>
      </div>
    </section>
  );
};

export default Contact;