import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 relative overflow-hidden bg-slate-900">
       {/* Spline Background */}
       <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-30">
          <iframe src="https://my.spline.design/dunes-3fd4468737972c9a084de27efa2263c4" frameBorder="0" width="100%" height="100%" className="w-full h-full object-cover"></iframe>
       </div>

      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-white mb-16">
          Client Success Stories
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="glass-card p-8 rounded-2xl relative">
              <Quote className="absolute top-6 right-6 text-purple-500/20" size={48} />
              <p className="text-slate-300 italic mb-8 relative z-10">"{t.content}"</p>
              
              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border-2 border-purple-500" />
                <div>
                  <h4 className="text-white font-bold">{t.name}</h4>
                  <p className="text-slate-500 text-sm">{t.role}, {t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;