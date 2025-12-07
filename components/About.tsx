import React from 'react';
import { Terminal, ShoppingBag, BarChart, Palette, Globe, Wrench, Briefcase, Award } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden bg-slate-950">
      
      {/* Unicorn Studio Background */}
      <div data-us-project="qF3qXhdiOxdUeQYH8wCK" className="absolute top-0 left-0 -z-10 w-full h-full opacity-30"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row gap-16 items-center mb-24">
            {/* Image */}
            <div className="relative w-full lg:w-1/3">
                <div className="relative z-10 glass-card p-2 rounded-2xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                <img 
                    src="https://picsum.photos/id/1/600/700" 
                    alt="Kahriman Ahmeti" 
                    className="w-full h-auto rounded-xl grayscale hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute bottom-6 left-6 right-6 bg-slate-900/90 backdrop-blur-md p-4 rounded-lg border border-white/10 text-center">
                    <p className="text-white font-bold text-lg">Moni Ahmeti</p>
                    <p className="text-purple-400 text-sm">Expert Full-Stack Engineer</p>
                </div>
                </div>
                {/* Decorative blobs */}
                <div className="absolute -top-10 -left-10 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl -z-10"></div>
                <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl -z-10"></div>
            </div>

            {/* Intro Text & Bio */}
            <div className="w-full lg:w-2/3">
                <h2 className="text-purple-500 font-bold tracking-widest uppercase text-sm mb-4">About Me</h2>
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                    Moni Ahmeti
                </h1>
                <h3 className="text-xl md:text-2xl text-slate-300 font-medium mb-8 flex items-center gap-3">
                   Expert Full-Stack Engineer & Web Consultant
                </h3>
                
                <div className="space-y-6 text-lg text-slate-400 leading-relaxed mb-10">
                    <p>
                        Building high-converting websites and web applications for clients worldwide. I am a passionate technologist with a proven track record of solving real business problems through elegant code and strategic design.
                    </p>
                    <p>
                        With over <strong className="text-white">10 years of experience</strong> in the tech industry, I currently serve as a Senior Full-Stack Engineer at <strong className="text-white">Inclus</strong>. My journey has taken me from building complex backend architectures to crafting pixel-perfect user interfaces, giving me a unique holistic perspective on product development.
                    </p>
                    <p>
                        Throughout my career, I've had the privilege of working with <strong className="text-white">2,000+ trading and consultancy clients</strong>, delivering robust digital products where performance, security, and user experience are paramount. I specialize in the modern web stack—Next.js, React, Tailwind, and Shopify—to help businesses scale.
                    </p>
                </div>
                
                <div className="flex flex-wrap gap-4">
                    <a href="#portfolio" className="bg-purple-600 hover:bg-purple-500 text-white px-8 py-3 rounded-full font-semibold transition-all shadow-[0_0_20px_rgba(147,51,234,0.3)] hover:shadow-[0_0_30px_rgba(147,51,234,0.5)]">
                        Check My Work
                    </a>
                    <a href="#contact" className="border border-white/20 hover:bg-white/5 text-white px-8 py-3 rounded-full font-semibold transition-all">
                        Hire Me Today
                    </a>
                </div>
            </div>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
             <AchievementCard 
                icon={<Globe className="text-blue-400" size={32} />}
                value="50+"
                label="Websites Delivered"
                desc="High-performance sites & stores."
             />
             <AchievementCard 
                icon={<BarChart className="text-green-400" size={32} />}
                value="40%"
                label="Conversion Uplift"
                desc="Average increase for clients."
             />
             <AchievementCard 
                icon={<Award className="text-yellow-400" size={32} />}
                value="10+"
                label="Years Experience"
                desc="Mastering web technologies."
             />
             <AchievementCard 
                icon={<Briefcase className="text-purple-400" size={32} />}
                value="2000+"
                label="Clients Served"
                desc="Trading & consultancy projects."
             />
        </div>

        {/* Expertise / Skills Grid */}
        <div>
            <div className="text-center mb-16">
                <h3 className="text-3xl font-bold text-white mb-4">Skills & Expertise</h3>
                <p className="text-slate-400 max-w-2xl mx-auto">
                    A comprehensive toolkit designed to deliver fast, secure, and scalable digital solutions.
                </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                <SkillCard 
                  icon={<Terminal />} 
                  title="Front-End Dev" 
                  desc="Next.js, React, Tailwind, TypeScript" 
                />
                <SkillCard 
                  icon={<ShoppingBag />} 
                  title="E-Commerce Stores" 
                  desc="Shopify, WooCommerce, Custom Builds" 
                />
                <SkillCard 
                  icon={<BarChart />} 
                  title="CRO & Analytics" 
                  desc="Landing Pages, A/B Testing, GA4" 
                />
                <SkillCard 
                  icon={<Palette />} 
                  title="UI/UX Design" 
                  desc="Figma, Branding, Prototyping" 
                />
                 <SkillCard 
                  icon={<Globe />} 
                  title="SEO & Performance" 
                  desc="Technical SEO, Core Web Vitals" 
                />
                <SkillCard 
                  icon={<Wrench />} 
                  title="Troubleshooting" 
                  desc="Bug Fixes, Refactoring, Maintenance" 
                />
                <SkillCard 
                  icon={<Briefcase />} 
                  title="Consulting" 
                  desc="Tech Strategy, Mentoring, Reviews" 
                />
                <SkillCard 
                  icon={<Award />} 
                  title="Backend & DB" 
                  desc="Supabase, Python, SQL, APIs" 
                />
            </div>
        </div>

      </div>
    </section>
  );
};

// Internal Helper Components

const AchievementCard = ({ icon, value, label, desc }: { icon: React.ReactNode, value: string, label: string, desc: string }) => (
    <div className="glass-card p-6 rounded-xl border border-white/10 hover:border-purple-500/50 transition-colors group">
        <div className="mb-4 transform group-hover:scale-110 transition-transform duration-300">{icon}</div>
        <div className="text-4xl font-bold text-white mb-2">{value}</div>
        <div className="text-sm font-bold text-purple-400 uppercase tracking-wide mb-2">{label}</div>
        <p className="text-slate-400 text-sm leading-snug">{desc}</p>
    </div>
);

const SkillCard = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
    <div className="bg-slate-900/40 p-6 rounded-xl border border-white/5 hover:bg-slate-800/60 hover:border-purple-500/30 transition-all duration-300">
        <div className="w-12 h-12 bg-slate-950 rounded-lg flex items-center justify-center text-purple-400 mb-4 shadow-lg border border-white/5">
            {React.isValidElement(icon) 
              ? React.cloneElement(icon as React.ReactElement<{ size?: number | string }>, { size: 24 }) 
              : icon}
        </div>
        <h4 className="text-lg font-bold text-white mb-2">{title}</h4>
        <p className="text-slate-400 text-sm">{desc}</p>
    </div>
);

export default About;