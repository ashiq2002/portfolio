"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Smartphone,
  ArrowUpRight,
  X,
  CheckCircle2,
  Layers,
  ExternalLink,
} from "lucide-react";
import { SiFlutter, SiGoogleplay } from "react-icons/si";
import { flutterProjects, FlutterAppProject } from "@/data/portfolio";

const categories = [
  "All",
  "EdTech & Health",
  "Enterprise & HR",
  "Business & CRM",
  "Real-Time",
] as const;

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>("All");
  const [selectedApp, setSelectedApp] = useState<FlutterAppProject | null>(null);
  const [activeShotIdx, setActiveShotIdx] = useState(0);

  const filteredProjects =
    activeCategory === "All"
      ? flutterProjects
      : flutterProjects.filter((p) => p.category === activeCategory);

  const openModal = (project: FlutterAppProject) => {
    setSelectedApp(project);
    setActiveShotIdx(0);
  };

  return (
    <section
      id="projects"
      className="py-24 bg-[#05050a]/75 relative border-t border-[#fcee0a]/20"
    >
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center max-w-2xl mx-auto"
        >
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#ff2a85] mb-2 block">
            03. PRODUCTION_APPS {"//"} PORTFOLIO
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-black text-white uppercase tracking-wide mb-3">
            Flutter <span className="text-[#00f0ff]">App Showcase</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-medium">
            Live Google Play Store applications &amp; enterprise mobile systems across EdTech,
            Health, ERP, Real-Time Auctions, Logistics, and HR.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs sm:text-sm font-mono uppercase tracking-wider transition-all cursor-pointer cyber-chamfer-sm ${
                  isActive
                    ? "bg-[#fcee0a] text-black font-bold shadow-[0_0_20px_rgba(252,238,10,0.4)]"
                    : "bg-[#0b0b16] text-slate-300 border border-white/15 hover:border-[#00f0ff] hover:text-[#00f0ff]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                onClick={() => openModal(project)}
                className="group cursor-pointer bg-[#0b0b16] border border-white/15 hover:border-[#fcee0a] overflow-hidden flex flex-col justify-between transition-all hover:-translate-y-1 cyber-chamfer hover:shadow-[0_0_28px_rgba(252,238,10,0.16)]"
              >
                <div>
                  {/* Real Play Store Screenshots Strip OR Clean Gradient Banner */}
                  {project.screenshots && project.screenshots.length > 0 ? (
                    <div className="relative h-44 bg-[#06060d] border-b border-white/10 overflow-hidden p-3">
                      <div className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-20`} />
                      <div className="relative z-10 flex items-center justify-between mb-2">
                        <span className="px-2 py-0.5 bg-black/80 border border-white/15 text-[#00f0ff] text-[10px] font-mono uppercase flex items-center gap-1.5">
                          <SiGoogleplay size={10} className="text-[#fcee0a]" /> Play Store
                        </span>
                        <span className="p-1 bg-black/80 text-[#fcee0a] group-hover:bg-[#fcee0a] group-hover:text-black transition-colors cyber-chamfer-sm">
                          <ArrowUpRight size={14} />
                        </span>
                      </div>

                      <div className="relative z-10 grid grid-cols-3 gap-2 h-32">
                        {project.screenshots.map((shot, sIdx) => (
                          <div
                            key={shot}
                            className="rounded-md overflow-hidden border border-white/15 bg-black/60 shadow-md"
                          >
                            <img
                              src={shot}
                              alt={`${project.name} screenshot ${sIdx + 1}`}
                              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className={`h-44 bg-gradient-to-br ${project.accent} p-5 relative overflow-hidden flex flex-col justify-between`}>
                      <div className="absolute -right-4 -bottom-6 opacity-20 text-black">
                        <Smartphone size={120} />
                      </div>
                      <div className="relative z-10 flex items-start justify-between">
                        <span className="px-2.5 py-1 bg-black/75 border border-white/20 text-[#00f0ff] text-[10px] font-mono uppercase">
                          {String(idx + 1).padStart(2, "0")} {"//"} {project.platforms.join(" • ")}
                        </span>
                        <span className="p-1.5 bg-black/70 text-[#fcee0a] group-hover:bg-[#fcee0a] group-hover:text-black transition-colors cyber-chamfer-sm">
                          <ArrowUpRight size={16} />
                        </span>
                      </div>
                      <div className="relative z-10 flex items-center gap-2 text-white font-mono text-xs uppercase tracking-wider drop-shadow">
                        <SiFlutter size={16} />
                        <span>{project.category}</span>
                      </div>
                    </div>
                  )}

                  {/* Card Body */}
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-2">
                      {project.iconPath && (
                        <img
                          src={project.iconPath}
                          alt={`${project.name} icon`}
                          className="w-10 h-10 rounded-xl border border-white/15 object-cover shrink-0"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-lg font-display font-bold text-white group-hover:text-[#fcee0a] transition-colors truncate">
                            {project.name}
                          </h3>
                          <span className="text-[10px] font-mono text-[#00f0ff] bg-[#00f0ff]/10 border border-[#00f0ff]/30 px-2 py-0.5 shrink-0">
                            {project.stateManagement}
                          </span>
                        </div>
                        <p className="text-xs font-mono text-[#ff2a85] truncate">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm text-slate-300 leading-relaxed line-clamp-3 font-medium mt-3">
                      {project.summary}
                    </p>
                  </div>
                </div>

                {/* Tech Stack & Play Store Link Footer */}
                <div className="px-6 pb-5 pt-1 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 bg-[#05050a] border border-white/10 text-[11px] font-mono text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  {project.playStoreUrl && (
                    <a
                      href={project.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-[11px] font-mono text-[#fcee0a] hover:text-[#00f0ff] flex items-center gap-1 shrink-0"
                    >
                      <SiGoogleplay size={11} /> Store
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* App Case Study & Screenshot Gallery Modal */}
      <AnimatePresence>
        {selectedApp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedApp(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#0b0b16] border border-[#00f0ff]/60 shadow-[0_0_40px_rgba(0,240,255,0.2)] cyber-chamfer"
            >
              <div className={`bg-gradient-to-r ${selectedApp.accent} p-6 flex items-start justify-between gap-4`}>
                <div className="flex items-center gap-3.5">
                  {selectedApp.iconPath && (
                    <img
                      src={selectedApp.iconPath}
                      alt={selectedApp.name}
                      className="w-14 h-14 rounded-2xl border-2 border-white/40 object-cover shadow-lg shrink-0"
                    />
                  )}
                  <div>
                    <span className="inline-block px-2.5 py-0.5 bg-black/75 text-[#fcee0a] text-xs font-mono mb-1.5">
                      {selectedApp.company} {"//"} {selectedApp.platforms.join(" / ")}
                    </span>
                    <h3 className="text-2xl font-display font-black text-white uppercase">
                      {selectedApp.name}
                    </h3>
                    <p className="text-white/95 text-sm font-medium">{selectedApp.subtitle}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedApp(null)}
                  aria-label="Close modal"
                  className="p-2 bg-black/60 text-[#fcee0a] hover:bg-[#fcee0a] hover:text-black transition-colors cursor-pointer cyber-chamfer-sm shrink-0"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-6 space-y-5">
                {/* Real Play Store Screenshot Gallery */}
                {selectedApp.screenshots && selectedApp.screenshots.length > 0 && (
                  <div className="bg-[#05050a] border border-white/10 p-4 rounded-xl">
                    <div className="grid grid-cols-3 gap-3">
                      {selectedApp.screenshots.map((shot, sIdx) => (
                        <button
                          key={shot}
                          type="button"
                          onClick={() => setActiveShotIdx(sIdx)}
                          className={`rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                            activeShotIdx === sIdx
                              ? "border-[#fcee0a] shadow-[0_0_15px_rgba(252,238,10,0.3)]"
                              : "border-white/10 opacity-80 hover:opacity-100"
                          }`}
                        >
                          <img
                            src={shot}
                            alt={`${selectedApp.name} preview ${sIdx + 1}`}
                            className="w-full h-44 sm:h-56 object-cover object-top"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-medium">
                  {selectedApp.summary}
                </p>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#00f0ff] mb-3 flex items-center gap-1.5">
                    <Layers size={14} /> Engineering Highlights
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedApp.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <CheckCircle2 size={16} className="text-[#fcee0a] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {selectedApp.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-[#05050a] border border-[#00f0ff]/40 text-[#00f0ff] text-xs font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {selectedApp.playStoreUrl && (
                    <a
                      href={selectedApp.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-[#fcee0a] text-black hover:bg-[#00f0ff] font-display font-bold text-xs uppercase tracking-wider flex items-center gap-2 cyber-chamfer-sm transition-colors"
                    >
                      <SiGoogleplay size={13} /> Open on Google Play <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
