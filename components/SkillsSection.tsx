"use client";

import { motion } from "framer-motion";
import {
  SiDart,
  SiKotlin,
  SiTypescript,
  SiMysql,
  SiFlutter,
  SiFirebase,
  SiSupabase,
  SiSocketdotio,
  SiPusher,
} from "react-icons/si";
import { FaJava, FaAndroid, FaLayerGroup } from "react-icons/fa";
import { TbApi, TbWorldWww, TbPackages, TbRocket, TbRipple, TbBoxModel } from "react-icons/tb";

const skillCategories = [
  {
    title: "Flutter & Mobile Core",
    code: "SYS_01",
    subtitle: "Cross-platform & native foundations",
    accent: "text-[#00f0ff] border-[#00f0ff]/40 bg-[#00f0ff]/10",
    skills: [
      { name: "Flutter", icon: <SiFlutter /> },
      { name: "Dart", icon: <SiDart /> },
      { name: "Android SDK", icon: <FaAndroid /> },
      { name: "Kotlin", icon: <SiKotlin /> },
      { name: "Java", icon: <FaJava /> },
      { name: "Jetpack", icon: <TbRocket /> },
    ],
  },
  {
    title: "State & Architecture",
    code: "SYS_02",
    subtitle: "Predictable, scalable app structure",
    accent: "text-[#fcee0a] border-[#fcee0a]/40 bg-[#fcee0a]/10",
    skills: [
      { name: "BLoC / Cubit", icon: <TbPackages /> },
      { name: "GetX", icon: <TbBoxModel /> },
      { name: "Riverpod", icon: <TbRipple /> },
      { name: "Provider", icon: <FaLayerGroup /> },
    ],
  },
  {
    title: "Real-Time & Backend",
    code: "SYS_03",
    subtitle: "Low-latency sync & cloud services",
    accent: "text-[#ff2a85] border-[#ff2a85]/40 bg-[#ff2a85]/10",
    skills: [
      { name: "gRPC", icon: <TbApi /> },
      { name: "Pusher", icon: <SiPusher /> },
      { name: "Socket.io", icon: <SiSocketdotio /> },
      { name: "Supabase", icon: <SiSupabase /> },
      { name: "Firebase", icon: <SiFirebase /> },
      { name: "REST API", icon: <TbWorldWww /> },
    ],
  },
  {
    title: "Data & Supporting Tech",
    code: "SYS_04",
    subtitle: "Storage & full-stack awareness",
    accent: "text-emerald-300 border-emerald-400/40 bg-emerald-500/10",
    skills: [
      { name: "SQL / SQLite", icon: <SiMysql /> },
      { name: "TypeScript", icon: <SiTypescript /> },
    ],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 bg-[#070710]/75 relative border-t border-[#00f0ff]/20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-center max-w-2xl mx-auto"
        >
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#fcee0a] mb-2 block">
            04. CYBER_LOADOUT // 技術スタック
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-black text-white uppercase tracking-wide mb-3">
            Technical <span className="text-[#ff2a85]">Arsenal</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-medium">
            Equipped frameworks, state engines, and real-time protocols for production mobile builds.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="bg-[#0b0b16] border border-white/15 p-7 hover:border-[#00f0ff]/60 transition-all cyber-chamfer"
            >
              <div className="flex items-start justify-between mb-5 pb-3 border-b border-white/10">
                <div>
                  <h3 className="text-lg font-display font-bold text-white uppercase tracking-wide">
                    {category.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5 font-medium">{category.subtitle}</p>
                </div>
                <span className="text-[11px] font-mono text-[#fcee0a]">{category.code}</span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className={`px-3.5 py-2 border text-xs sm:text-sm font-mono font-semibold flex items-center gap-2 transition-transform hover:-translate-y-0.5 cyber-chamfer-sm ${category.accent}`}
                  >
                    <span className="text-base">{skill.icon}</span>
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
