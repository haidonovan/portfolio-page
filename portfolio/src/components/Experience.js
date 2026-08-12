"use client";

import { Briefcase, Calendar, MapPin, CheckCircle2, Quote } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function Experience() {
  const { experience, testimonials } = portfolioData;

  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold tracking-widest text-indigo-400 uppercase mb-3">
            Career Journey
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Work Experience & Track Record
          </p>
          <p className="text-base sm:text-lg text-slate-400">
            A timeline of key roles, architectural contributions, and measurable business achievements.
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto mb-20 relative">
          {/* Vertical Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 via-purple-500 to-transparent -translate-x-1/2 opacity-30" />

          <div className="space-y-12">
            {experience.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={item.id}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-slate-900 border-2 border-indigo-500 flex items-center justify-center text-indigo-400 shadow-lg shadow-indigo-500/30 z-10">
                    <Briefcase className="w-4 h-4" />
                  </div>

                  {/* Card Content */}
                  <div className={`w-full sm:w-[calc(50%-2.5rem)] ml-12 sm:ml-0 p-6 sm:p-7 rounded-2xl glass-card glass-card-hover border border-slate-800/80 ${
                    isEven ? "sm:mr-auto" : "sm:ml-auto"
                  }`}>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                        {item.period}
                      </span>
                      <span className="text-xs text-slate-400 flex items-center gap-1 font-medium">
                        <MapPin className="w-3.5 h-3.5" />
                        {item.location}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-1">{item.role}</h3>
                    <h4 className="text-sm font-semibold text-indigo-400 mb-4">{item.company}</h4>

                    <p className="text-slate-400 text-sm mb-5 leading-relaxed">{item.description}</p>

                    <div className="border-t border-slate-800/80 pt-4 space-y-2">
                      {item.achievements.map((ach, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                          <span>{ach}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Testimonials Sub-section */}
        <div className="max-w-4xl mx-auto pt-10 border-t border-slate-800/80">
          <div className="text-center mb-10">
            <h3 className="text-xl font-bold text-white mb-2">Client & Team Testimonials</h3>
            <p className="text-sm text-slate-400">What leaders say about working with me</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t) => (
              <div key={t.id} className="p-6 rounded-2xl glass-card border border-slate-800/80 relative">
                <Quote className="w-8 h-8 text-indigo-500/20 absolute top-4 right-4" />
                <p className="text-slate-300 text-sm italic mb-6 leading-relaxed">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover border border-indigo-500/30"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-white">{t.name}</h4>
                    <span className="text-xs text-slate-400">{t.role}, {t.company}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
