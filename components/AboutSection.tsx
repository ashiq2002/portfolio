"use client";

import { motion } from "framer-motion";
import { Layers, Zap, Cpu, Smartphone } from "lucide-react";
import { profile } from "@/data/portfolio";

const engineeringPillars = [
  {
    icon: <Layers className="text-[#fcee0a]" size={22} />,
    code: "MOD_01",
    title: "Clean Architecture & State",
    description:
      "Scalable, testable Flutter codebases using BLoC, Riverpod, GetX, and Provider with modular feature-first structure.",
  },
  {
    icon: <Zap className="text-[#00f0ff]" size={22} />,
    code: "MOD_02",
    title: "Real-Time & High-Speed APIs",
    description:
      "Sub-second live synchronization for auctions, ticketing, and logistics using gRPC, Pusher, Socket.io, and REST.",
  },
  {
    icon: <Cpu className="text-[#ff2a85]" size={22} />,
    code: "MOD_03",
    title: "Native & Hardware Integration",
    description:
      "Face recognition attendance, camera pipelines, GPS tracking, push alerts, and Kotlin/Java platform channels.",
  },
  {
    icon: <Smartphone className="text-[#fcee0a]" size={22} />,
    code: "MOD_04",
    title: "Production-Ready UI/UX",
    description:
      "Responsive, smooth custom animations and adaptive layouts engineered to feel native on Android & iOS.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-[#070710]/75 relative border-t border-[#00f0ff]/20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-center max-w-2xl mx-auto"
        >
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#00f0ff] mb-2 block">
            02. SYSTEM_PROFILE // プロフィール
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-black text-white uppercase tracking-wide mb-3">
            About <span className="text-[#fcee0a]">The Developer</span>
          </h2>
          <div className="w-28 h-1 bg-gradient-to-r from-[#fcee0a] via-[#00f0ff] to-[#ff2a85] mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Cyber Bio Panel */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 bg-[#0b0b16] border border-[#fcee0a]/30 p-7 cyber-chamfer relative"
          >
            <div className="flex items-center justify-between text-xs font-mono text-[#fcee0a] mb-4 pb-2 border-b border-white/10">
              <span>BIO_DATA.LOG</span>
              <span className="text-[#00f0ff]">DHAKA // BD</span>
            </div>

            <div className="space-y-4 text-slate-300 text-base leading-relaxed font-medium">
              <p>
                I&apos;m <span className="text-white font-bold">{profile.name}</span>, a{" "}
                <span className="text-[#fcee0a] font-bold">Flutter App Developer</span> based in{" "}
                {profile.location}. I specialize in architecting high-speed, production-grade mobile
                applications.
              </p>
              <p>
                From enterprise HR platforms with{" "}
                <span className="text-[#00f0ff]">on-device Face Recognition</span> to high-concurrency{" "}
                <span className="text-[#ff2a85]">Live Auction</span> and{" "}
                <span className="text-[#00f0ff]">gRPC Logistics</span> systems, I blend anime-grade
                visual polish with rock-solid mobile engineering.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 mt-8 pt-6 border-t border-white/10">
              {profile.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-3 bg-[#05050a] border border-[#00f0ff]/25 text-center cyber-chamfer-sm"
                >
                  <span className="block text-2xl font-display font-black text-[#fcee0a]">
                    {stat.value}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mt-1 block">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Engineering Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {engineeringPillars.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="p-6 bg-[#0b0b16] border border-white/10 hover:border-[#00f0ff]/60 transition-all group cyber-chamfer"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 bg-[#05050a] border border-white/15 flex items-center justify-center cyber-chamfer-sm group-hover:border-[#fcee0a]/60 transition-colors">
                    {pillar.icon}
                  </div>
                  <span className="font-mono text-[11px] text-[#00f0ff] opacity-75">
                    {pillar.code}
                  </span>
                </div>
                <h3 className="text-lg font-display font-bold text-white mb-2 group-hover:text-[#fcee0a] transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed font-medium">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
