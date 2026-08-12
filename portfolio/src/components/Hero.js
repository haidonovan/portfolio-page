"use client";

import { ArrowDown, Mail, Download, Sparkles } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/SocialIcons";
import { portfolioData } from "@/data/portfolioData";

export default function Hero() {
  const { personal, stats } = portfolioData;

  return (
    <section id="about" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-grid-pattern">
      {/* Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-indigo-600/20 via-purple-600/20 to-sky-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-72 h-72 bg-purple-600/15 rounded-full blur-[90px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 backdrop-blur-md mb-8 shadow-inner">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="text-xs font-medium text-slate-300">
              {personal.status}
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
            Building scalable digital experiences with{" "}
            <span className="text-gradient">modern technology.</span>
          </h1>

          {/* Subtitle / Bio */}
          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed font-normal">
            {personal.bio}
          </p>

          {/* Primary Call To Actions */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <a
              href="#projects"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-base font-semibold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 transition-all duration-200 shadow-xl shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:-translate-y-0.5"
            >
              <span>Explore My Work</span>
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </a>

            <a
              href={personal.resumeUrl}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-base font-semibold text-slate-200 bg-slate-900/90 border border-slate-800 hover:border-slate-700 hover:text-white hover:bg-slate-800/80 transition-all duration-200 backdrop-blur-md hover:-translate-y-0.5"
            >
              <Download className="w-4 h-4 text-indigo-400" />
              <span>Download CV</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-3 mb-16">
            <a
              href={personal.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-3 rounded-full bg-slate-900/80 border border-slate-800/90 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-800 transition-all hover:scale-110"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
            <a
              href={personal.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-3 rounded-full bg-slate-900/80 border border-slate-800/90 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-800 transition-all hover:scale-110"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>
            <a
              href={personal.social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter Profile"
              className="p-3 rounded-full bg-slate-900/80 border border-slate-800/90 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-800 transition-all hover:scale-110"
            >
              <TwitterIcon className="w-5 h-5" />
            </a>
            <a
              href={personal.social.email}
              aria-label="Email Me"
              className="p-3 rounded-full bg-slate-900/80 border border-slate-800/90 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-800 transition-all hover:scale-110"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          {/* Stats Bar */}
          <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-2xl glass-card border border-slate-800/80">
            {stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center p-3 text-center">
                <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-1">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm text-slate-400 font-medium">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
