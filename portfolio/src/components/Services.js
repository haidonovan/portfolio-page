"use client";

import { Code2, Layout, Zap, Server, CheckCircle2 } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function Services() {
  const { services } = portfolioData;

  const iconMap = {
    Code2: Code2,
    Layout: Layout,
    Zap: Zap,
    Server: Server,
  };

  return (
    <section id="services" className="py-24 relative bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold tracking-widest text-indigo-400 uppercase mb-3">
            What I Offer
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Services & Technical Expertise
          </p>
          <p className="text-base sm:text-lg text-slate-400">
            Delivering high-quality software solutions tailored to modern engineering standards and scalable business needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => {
            const IconComponent = iconMap[service.icon] || Code2;
            return (
              <div
                key={service.id}
                className="p-8 rounded-2xl glass-card glass-card-hover flex flex-col justify-between group"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 shadow-md">
                    <IconComponent className="w-7 h-7" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-slate-400 text-sm sm:text-base mb-6 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="border-t border-slate-800/80 pt-5 mt-4">
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
