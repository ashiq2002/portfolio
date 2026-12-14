"use client";

import { motion } from "framer-motion";
import { Building2, MapPin, Calendar, ArrowUpRight, ExternalLink } from "lucide-react";
import { experiences } from "@/data/portfolio";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-24 bg-[#05050a]/75 relative border-t border-[#ff2a85]/20 overflow-hidden"
    >
      <div className="container mx-auto px-6 relative z-10 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#00f0ff] mb-2 block">
            05. CAREER_TIMELINE {"//"} EXPERIENCE
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-black text-white uppercase tracking-wide mb-3">
            Career <span className="text-[#fcee0a]">Timeline</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-medium max-w-xl mx-auto">
            3+ years of progressive Flutter engineering experience across product &amp; enterprise software teams.
          </p>
        </motion.div>

        <div className="relative">
          {/* Glowing Vertical Spine */}
          <div className="absolute left-4 sm:left-6 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#fcee0a] via-[#00f0ff] to-[#ff2a85]/40" />

          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <motion.div
                key={`${exp.company}-${exp.period}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="relative pl-12 sm:pl-16 group"
              >
                {/* Timeline Step Node */}
                <div
                  className={`absolute left-[7px] sm:left-[15px] top-7 w-5 h-5 rotate-45 flex items-center justify-center border-2 transition-transform group-hover:scale-110 ${
                    exp.current
                      ? "bg-[#fcee0a] border-[#fcee0a] shadow-[0_0_16px_rgba(252,238,10,0.85)]"
                      : "bg-[#05050a] border-[#00f0ff] group-hover:border-[#fcee0a]"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 ${
                      exp.current ? "bg-black" : "bg-[#00f0ff]"
                    }`}
                  />
                </div>

                {/* Experience Card */}
                <div
                  className={`relative bg-[#0b0b16]/95 border p-6 sm:p-7 transition-all cyber-chamfer ${
                    exp.current
                      ? "border-[#fcee0a]/60 shadow-[0_0_30px_rgba(252,238,10,0.08)]"
                      : "border-white/15 hover:border-[#00f0ff]/60"
                  }`}
                >
                  {/* Top Row: Company Logo, Role, Company & Period */}
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                    <div className="flex items-start gap-4">
                      {/* Company Logo Container */}
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-white/95 border border-white/20 p-1.5 flex items-center justify-center shrink-0 shadow-md overflow-hidden">
                        <img
                          src={exp.logoPath}
                          alt={`${exp.company} logo`}
                          className="w-full h-full object-contain"
                        />
                      </div>

                      <div>
                        <div className="flex items-center gap-2.5 flex-wrap mb-1">
                          <span className="text-xs font-mono text-[#ff2a85] font-bold">
                            0{index + 1}
                          </span>
                          <h3 className="text-xl sm:text-2xl font-display font-bold text-white group-hover:text-[#fcee0a] transition-colors">
                            {exp.role}
                          </h3>
                          {exp.current && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#fcee0a] text-black text-[10px] font-mono font-bold uppercase tracking-wider cyber-chamfer-sm">
                              <span className="w-1.5 h-1.5 rounded-full bg-black animate-pulse" />
                              Current
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                          {exp.websiteUrl ? (
                            <a
                              href={exp.websiteUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#00f0ff] hover:text-[#fcee0a] font-semibold inline-flex items-center gap-1.5 transition-colors"
                            >
                              <Building2 size={15} />
                              <span>{exp.company}</span>
                              <ExternalLink size={12} />
                            </a>
                          ) : (
                            <span className="text-[#00f0ff] font-semibold inline-flex items-center gap-1.5">
                              <Building2 size={15} /> {exp.company}
                            </span>
                          )}
                          <span className="text-slate-400 text-xs font-mono flex items-center gap-1">
                            <MapPin size={12} className="text-[#ff2a85]" /> {exp.location}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-2 font-mono text-xs bg-[#05050a] border border-[#00f0ff]/35 px-3 py-1.5 text-slate-200 shrink-0 self-start cyber-chamfer-sm">
                      <Calendar size={13} className="text-[#fcee0a]" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  {/* Concise Engineering Impact */}
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-medium mb-5">
                    {exp.impact}
                  </p>

                  {/* Bottom Row: Tech Stack Chips & Link to Projects */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((item) => (
                        <span
                          key={item}
                          className="px-2.5 py-1 bg-[#05050a] border border-white/10 text-[11px] font-mono text-[#00f0ff]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <a
                      href="#projects"
                      className="text-xs font-mono text-[#fcee0a] hover:text-[#00f0ff] inline-flex items-center gap-1 transition-colors shrink-0"
                    >
                      View Apps <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
