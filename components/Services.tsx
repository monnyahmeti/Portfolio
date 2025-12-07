import React, { useState, useMemo } from 'react';
import { SERVICES } from '../constants';
import { Service, ServiceCategory } from '../types';
import { Check, Clock, ArrowUpRight, Search, Filter, Star, Zap } from 'lucide-react';

const Services: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(9);

  const categories = ['All', ...Object.values(ServiceCategory)];

  const filteredServices = useMemo(() => {
    return SERVICES.filter((service) => {
      const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory;
      const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            service.deliverables.some(d => d.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const displayedServices = filteredServices.slice(0, visibleCount);

  const handleShowMore = () => {
    setVisibleCount((prev) => prev + 9);
  };

  return (
    <section id="services" className="relative py-24 md:py-32 bg-slate-950 overflow-hidden">
      
      {/* Spline Background: Hero Light Copy */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-40 pointer-events-none">
         <iframe 
            src="https://my.spline.design/herolightcopy-HWuYMA6IdNGk0VGuyvrItNGB" 
            frameBorder="0" 
            width="100%" 
            height="100%"
            className="w-full h-full object-cover"
            title="Spline Background"
         ></iframe>
         {/* Overlay to ensure text readability */}
         <div className="absolute inset-0 bg-slate-950/70"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/10 backdrop-blur-sm text-purple-300 text-xs font-semibold mb-6">
            <Zap className="w-3 h-3 mr-2 text-yellow-400 fill-yellow-400" />
            50+ Premium Packages Available
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Accelerate Your Digital Growth
          </h2>
          <p className="text-lg text-slate-400 leading-relaxed">
            From complete e-commerce overhauls to quick technical fixes. Transparent pricing, defined timelines, and professional execution.
          </p>
        </div>

        {/* Controls: Filter & Search */}
        <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6 mb-12 bg-slate-900/40 backdrop-blur-md p-4 rounded-2xl border border-white/5 shadow-xl">
          
          {/* Categories */}
          <div className="w-full xl:w-auto overflow-x-auto pb-2 xl:pb-0 scrollbar-hide">
             <div className="flex items-center gap-2">
                <Filter size={18} className="text-slate-500 mr-2 shrink-0 hidden md:block" />
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setVisibleCount(9);
                    }}
                    className={`whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border ${
                      selectedCategory === cat
                        ? 'bg-purple-600 text-white border-purple-500 shadow-[0_0_15px_rgba(147,51,234,0.4)]'
                        : 'bg-slate-800/50 text-slate-400 border-transparent hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
             </div>
          </div>

          {/* Search */}
          <div className="relative w-full xl:w-80 shrink-0">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input
              type="text"
              placeholder="Find a service..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950/50 border border-slate-700 text-white pl-11 pr-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all placeholder-slate-500"
            />
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {/* Empty State */}
        {displayedServices.length === 0 && (
          <div className="text-center py-32 bg-slate-900/30 rounded-3xl border border-dashed border-slate-800">
            <Search className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">No services found</h3>
            <p className="text-slate-500">Try adjusting your filters or search query.</p>
            <button 
                onClick={() => {setSelectedCategory('All'); setSearchQuery('')}}
                className="mt-6 text-purple-400 hover:text-purple-300 font-medium"
            >
                Clear all filters
            </button>
          </div>
        )}

        {/* Pagination Button */}
        {visibleCount < filteredServices.length && (
          <div className="mt-16 text-center">
            <button
              onClick={handleShowMore}
              className="group relative inline-flex items-center justify-center px-8 py-4 font-semibold text-white transition-all duration-200 bg-slate-800 rounded-full hover:bg-slate-700 hover:shadow-lg hover:-translate-y-0.5 border border-white/10"
            >
              <span>View More Services</span>
              <span className="ml-2 bg-slate-700 px-2 py-0.5 rounded text-xs text-slate-300 group-hover:bg-slate-600">
                {filteredServices.length - visibleCount}
              </span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

interface ServiceCardProps {
  service: Service;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <div className={`
        group relative flex flex-col h-full
        bg-slate-900/60 backdrop-blur-md 
        border rounded-2xl overflow-hidden
        transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-purple-900/20
        ${service.isPopular ? 'border-purple-500/40 ring-1 ring-purple-500/20' : 'border-white/5 hover:border-purple-500/30'}
    `}>
      
      {/* "Popular" Badge */}
      {service.isPopular && (
        <div className="absolute top-0 right-0 z-20">
            <div className="bg-purple-600 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl shadow-lg flex items-center gap-1">
                <Star size={10} className="fill-white" /> POPULAR
            </div>
        </div>
      )}

      {/* Card Body */}
      <div className="p-7 flex flex-col h-full">
        
        {/* Title & Category */}
        <div className="mb-6">
           <span className="inline-block px-2 py-1 rounded-md bg-white/5 text-[10px] font-bold text-purple-300 uppercase tracking-widest mb-3 border border-white/5">
                {service.category}
           </span>
           <h3 className="text-xl font-bold text-white leading-tight group-hover:text-purple-200 transition-colors">
                {service.name}
           </h3>
        </div>

        {/* Deliverables List */}
        <div className="space-y-3 mb-8 flex-grow">
            {service.deliverables.slice(0, 4).map((item, idx) => (
            <div key={idx} className="flex items-start gap-3">
                <div className="mt-1 p-0.5 rounded-full bg-green-500/20 text-green-400 shrink-0">
                    <Check size={10} strokeWidth={4} />
                </div>
                <span className="text-slate-300 text-sm leading-snug">{item}</span>
            </div>
            ))}
        </div>

        {/* Pricing & Footer */}
        <div className="pt-6 border-t border-white/5 mt-auto">
            <div className="flex items-end justify-between mb-5">
                <div>
                    <div className="text-slate-500 text-xs font-medium uppercase tracking-wider mb-1">Estimated Cost</div>
                    <div className="text-white text-lg font-bold tracking-tight">{service.price}</div>
                </div>
                <div className="text-right">
                    <div className="text-slate-500 text-xs font-medium uppercase tracking-wider mb-1">Timeline</div>
                    <div className="flex items-center text-slate-300 text-sm font-medium justify-end">
                        <Clock size={14} className="mr-1.5 text-purple-400" />
                        {service.timeline}
                    </div>
                </div>
            </div>

            {service.upsell && (
                <div className="mb-5 px-3 py-2 bg-slate-950/50 rounded-lg border border-white/5 flex items-start gap-2">
                    <div className="mt-0.5 text-yellow-400 shrink-0"><Zap size={12} className="fill-yellow-400"/></div>
                    <p className="text-xs text-slate-400">
                        <span className="text-slate-200 font-semibold">Upsell:</span> {service.upsell}
                    </p>
                </div>
            )}

            <a 
              href={`#service/${service.id}`}
              onClick={(e) => {
                  e.preventDefault();
                  window.location.hash = `service/${service.id}`;
              }}
              className="w-full group/btn flex items-center justify-center gap-2 bg-white text-slate-950 hover:bg-purple-500 hover:text-white py-3.5 rounded-xl font-bold transition-all duration-300"
            >
                Book This Service
                <ArrowUpRight size={16} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
            </a>
        </div>
      </div>
    </div>
  );
};

export default Services;