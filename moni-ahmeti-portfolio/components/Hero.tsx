import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
        const headerOffset = 100;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
        window.history.pushState(null, '', `#${id}`);
    }
  };

  return (
    <section className="relative h-screen w-full flex items-center overflow-hidden">
      {/* Spline Background */}
      <div className="spline-container absolute top-0 left-0 w-full h-full -z-10">
        <iframe
            src="https://my.spline.design/aidatamodelinteraction-mdTL3FktFVHgDvFr5TKtnYDV"
            frameBorder="0"
            width="100%"
            height="100%"
            id="aura-spline"
            title="3D Background"
        ></iframe>
      </div>

      {/* Gradient Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/20 to-slate-950 z-10 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-20 pt-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/10 backdrop-blur-sm text-purple-300 text-xs font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-purple-400 mr-2 animate-pulse"></span>
            Available for New Projects
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
            From concept to conversion  <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-400 to-cyan-400">
               I build digital systems that win.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-xl leading-relaxed">
            I'm <strong className="text-white">Moni Ahmeti</strong>, a Full Stack Engineer & Product Strategist. I transform complex problems into elegant, high-converting digital solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#services" 
              onClick={(e) => handleScrollTo(e, 'services')}
              className="group flex items-center justify-center gap-2 bg-white text-slate-950 px-8 py-4 rounded-full font-bold transition-all hover:bg-slate-200 cursor-pointer"
            >
              Explore 50+ Services
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#portfolio" 
              onClick={(e) => handleScrollTo(e, 'portfolio')}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-white border border-white/20 hover:bg-white/10 backdrop-blur-sm transition-all cursor-pointer"
            >
              View Work
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-slate-400 animate-bounce">
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <ChevronDown size={20} />
      </div>
    </section>
  );
};

export default Hero;