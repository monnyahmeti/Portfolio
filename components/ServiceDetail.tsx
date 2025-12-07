import React, { useState } from 'react';
import { ArrowLeft, CheckCircle, Clock, DollarSign, Zap, Star } from 'lucide-react';
import { Service } from '../types';
import BookingModal from './BookingModal';

interface ServiceDetailProps {
  service: Service;
  onBack: () => void;
}

const ServiceDetail: React.FC<ServiceDetailProps> = ({ service, onBack }) => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-12">
      <div className="container mx-auto px-6">
        
        {/* Breadcrumb / Back */}
        <button 
          onClick={onBack}
          className="group flex items-center text-slate-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Services
        </button>

        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="mb-6">
               <span className="inline-block px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-sm font-bold uppercase tracking-wider mb-4 border border-purple-500/20">
                 {service.category}
               </span>
               <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                 {service.name}
               </h1>
               <p className="text-xl text-slate-300 leading-relaxed mb-8">
                 Get professional, high-quality execution for your {service.name.toLowerCase()} needs. 
                 Designed to scale your business and improve conversions.
               </p>
            </div>

            {/* Deliverables Section */}
            <div className="bg-slate-900/50 border border-white/5 rounded-2xl p-8 mb-8">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                What's Included
              </h3>
              <ul className="grid sm:grid-cols-2 gap-4">
                {service.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle className="text-green-500 mt-1 shrink-0" size={20} />
                    <span className="text-slate-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Process / Why Me (Static Content for Demo) */}
            <div className="prose prose-invert max-w-none text-slate-400">
               <h3 className="text-white text-2xl font-bold mb-4">Why choose this package?</h3>
               <p>
                 I leverage over 10 years of engineering experience to deliver not just code, but business results. 
                 Every project includes a comprehensive review, performance optimization, and post-launch support 
                 to ensure your success.
               </p>
            </div>
          </div>

          {/* Sidebar / Pricing Card */}
          <div className="lg:col-span-1">
             <div className="sticky top-28 bg-slate-900 border border-white/10 rounded-2xl p-6 shadow-2xl shadow-purple-900/10">
                {service.isPopular && (
                  <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-bold uppercase tracking-widest py-1.5 px-3 rounded mb-4 inline-flex items-center gap-1">
                    <Star size={12} className="fill-white" /> Popular Choice
                  </div>
                )}
                
                <div className="mb-6">
                  <p className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-2">Estimated Investment</p>
                  <div className="flex items-baseline gap-1">
                     <span className="text-3xl font-bold text-white">{service.price}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-slate-300 mb-6 pb-6 border-b border-white/5">
                   <Clock className="text-purple-400" size={20} />
                   <span>Delivery: <strong>{service.timeline}</strong></span>
                </div>

                <button 
                  onClick={() => setIsBookingOpen(true)}
                  className="w-full bg-white text-slate-900 hover:bg-slate-200 font-bold py-4 rounded-xl transition-colors mb-4 flex items-center justify-center gap-2 shadow-lg"
                >
                  Proceed to Book
                  <Zap size={18} className="fill-slate-900" />
                </button>

                <p className="text-center text-slate-500 text-xs mb-6">
                  Secure your spot. No payment required today.
                </p>

                {service.upsell && (
                  <div className="bg-slate-950 rounded-xl p-4 border border-dashed border-slate-700">
                     <div className="flex items-center gap-2 text-yellow-400 font-bold text-sm mb-1">
                        <Zap size={14} className="fill-yellow-400" /> Optional Upgrade
                     </div>
                     <p className="text-slate-400 text-sm">
                        {service.upsell}
                     </p>
                  </div>
                )}
             </div>
          </div>
        </div>
      </div>

      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
        service={service} 
      />
    </div>
  );
};

export default ServiceDetail;