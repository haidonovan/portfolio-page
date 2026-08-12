"use client";

import { Cpu, Terminal, Database, Code, ShieldCheck } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function Skills() {
  const { skillCategories } = portfolioData;

  const categoryIcons = [Code, Database, Terminal];

  return (
    <section id="skills" className="py-24 relative bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold tracking-widest text-indigo-400 uppercase mb-3">
            Technical Stack
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Skills & Core Competencies
          </p>
          <p className="text-base sm:text-lg text-slate-400">
            A breakdown of my technical proficiencies and primary tools used in building production software.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((cat, idx) => {
            const IconComp = categoryIcons[idx % categoryIcons.length] || Cpu;
            return (
              <div
                key={cat.name}
                className="p-7 rounded-2xl glass-card border border-slate-800/80 hover:border-indigo-500/30 transition-all duration-300"
              >
                <div className="flex items-center gap-3.5 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shadow-inner">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{cat.name}</h3>
                    <span className="text-xs text-slate-400 font-medium">
                      {cat.skills.length} core technologies
                    </span>
                  </div>
                </div>

                <div className="space-y-6">
                  {cat.skills.map((skill) => (
                    <div key={skill.name} className="group">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="font-semibold text-slate-200 group-hover:text-white transition-colors">
                          {skill.name}
                        </span>
                        <span className="text-xs font-semibold text-indigo-400 bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-800/50">
                          {skill.level}
                        </span>
                      </div>
                      
                      {/* Skill Bar */}
                      <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800">
                        <div
                          className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-sky-400 rounded-full transition-all duration-500"
                          style={{ width: `${skill.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
