"use client";

import { motion } from "framer-motion";
import { Download, ArrowRight, Github, Linkedin, Mail, Terminal, CheckCircle2 } from "lucide-react";
import { SiFlutter, SiDart } from "react-icons/si";
import { profile } from "@/data/portfolio";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-[#05050a]/65"
    >
      {/* Cyber Grid + Scanline + Ambient Neon */}
      <div className="absolute inset-0 bg-cyber-grid opacity-60" />
      <div className="absolute inset-0 cyber-scanlines pointer-events-none" />
      <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-[#ff2a85]/12 blur-[130px] pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full bg-[#00f0ff]/12 blur-[130px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Professional Flutter Identity */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          {/* Availability Tag */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-[#0b0b16] border border-[#00f0ff]/40 text-[#00f0ff] text-xs font-mono tracking-wider uppercase mb-6 cyber-chamfer-sm shadow-[0_0_15px_rgba(0,240,255,0.12)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#fcee0a] opacity-80" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#fcee0a]" />
            </span>
            <span>Open to Full-Time &amp; Product Teams // Dhaka, BD</span>
          </div>

          {/* Name Banner */}
          <div className="mb-4">
            <div className="inline-flex items-center gap-3 mb-2">
              <span className="hidden sm:block w-12 h-3 cyber-hazard" />
              <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#ff2a85] font-bold">
                MOBILE APPLICATION ENGINEER
              </span>
            </div>
            <h1
              data-text="MD. ASHIQ HOSSAIN"
              className="cyber-glitch text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight uppercase leading-[1.08]"
            >
              MD. ASHIQ HOSSAIN
            </h1>
          </div>

          {/* Role Badge */}
          <div className="inline-flex items-center gap-2.5 bg-[#fcee0a] text-black px-5 py-2 font-display font-extrabold text-base sm:text-xl uppercase tracking-wider -skew-x-6 cyber-chamfer-sm mb-6 shadow-[0_0_25px_rgba(252,238,10,0.3)]">
            <SiFlutter size={22} className="shrink-0 skew-x-6" />
            <span className="skew-x-6">Flutter App Developer</span>
          </div>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-8 font-medium">
            Building scalable, production-grade{" "}
            <span className="text-[#00f0ff] font-bold">Android &amp; iOS</span> applications with{" "}
            <span className="text-[#fcee0a] font-bold">Flutter &amp; Dart</span>—with{" "}
            <span className="text-white font-semibold">8+ live apps on Google Play</span>, clean
            state management (<span className="font-mono text-sm text-[#00f0ff]">BLoC / Riverpod / GetX</span>),
            and real-time backends (<span className="font-mono text-sm text-[#ff2a85]">gRPC / Pusher / Supabase</span>).
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-9">
            <a
              href="#projects"
              className="px-7 py-3.5 bg-[#fcee0a] text-black font-display font-extrabold text-xs sm:text-sm uppercase tracking-wider hover:bg-[#00f0ff] transition-all cyber-chamfer flex items-center gap-2 shadow-[0_0_25px_rgba(252,238,10,0.25)]"
            >
              View Play Store Apps <ArrowRight size={17} />
            </a>
            <a
              href={profile.resumePath}
              download="MD_Ashiq_Hossain_Flutter_Resume.pdf"
              className="px-7 py-3.5 bg-[#0b0b16] border border-[#00f0ff]/60 text-[#00f0ff] font-display font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-[#00f0ff]/15 hover:border-[#00f0ff] transition-all cyber-chamfer flex items-center gap-2"
            >
              <Download size={17} /> Download CV
            </a>
          </div>

          {/* Quick Social Links */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-5 text-slate-400 font-mono text-xs uppercase tracking-wider">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-[#fcee0a] transition-colors"
            >
              <Github size={17} /> GitHub
            </a>
            <span className="text-[#ff2a85]">{"//"}</span>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-[#00f0ff] transition-colors"
            >
              <Linkedin size={17} /> LinkedIn
            </a>
            <span className="text-[#ff2a85]">{"//"}</span>
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-2 hover:text-[#ff2a85] transition-colors"
            >
              <Mail size={17} /> Email
            </a>
          </div>
        </motion.div>

        {/* Right: Clean Profile & Architecture Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="relative w-full max-w-[390px]">
            <div className="absolute -inset-1.5 bg-gradient-to-tr from-[#fcee0a] via-[#ff2a85] to-[#00f0ff] opacity-35 blur-lg cyber-chamfer" />

            <div className="relative bg-[#090914] border border-[#00f0ff]/40 p-5 cyber-chamfer shadow-2xl">
              {/* Top Bar */}
              <div className="flex items-center justify-between mb-4 pb-2.5 border-b border-white/10 font-mono text-[11px]">
                <span className="flex items-center gap-1.5 text-[#fcee0a]">
                  <Terminal size={13} /> ASHIQ_HOSSAIN.DART
                </span>
                <span className="px-2 py-0.5 bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 font-bold">
                  PLAY STORE LIVE
                </span>
              </div>

              {/* Profile Photo Frame */}
              <div className="relative w-52 h-52 mx-auto mb-5 p-1 bg-gradient-to-br from-[#fcee0a] via-[#ff2a85] to-[#00f0ff] cyber-chamfer">
                <div className="relative w-full h-full bg-[#05050a] overflow-hidden cyber-chamfer">
                  <img
                    src={profile.avatarPath}
                    alt="MD. Ashiq Hossain - Flutter App Developer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05050a]/70 via-transparent to-[#00f0ff]/10 pointer-events-none" />
                  <div className="absolute bottom-2 left-2 right-2 flex justify-between items-center px-2 py-1 bg-black/80 border border-[#00f0ff]/40 font-mono text-[10px] text-[#00f0ff]">
                    <span>3+ YRS EXP</span>
                    <span className="text-[#fcee0a]">FLUTTER • DART</span>
                  </div>
                </div>
              </div>

              {/* Architecture Summary Snippet */}
              <div className="bg-[#05050a] border border-white/10 p-3.5 font-mono text-xs leading-relaxed text-slate-300 cyber-chamfer-sm">
                <div className="flex items-center gap-1.5 text-[10px] text-[#ff2a85] mb-1.5 uppercase tracking-wider">
                  <SiDart size={12} className="text-[#00f0ff]" /> production_profile.dart
                </div>
                <div>
                  <span className="text-[#00f0ff]">const</span>{" "}
                  <span className="text-[#fcee0a]">engineer</span> ={" "}
                  <span className="text-[#ff2a85]">FlutterEngineer</span>(
                </div>
                <div className="pl-3">
                  architecture: <span className="text-[#fcee0a]">&apos;Clean + Feature-First&apos;</span>,
                </div>
                <div className="pl-3">
                  realtime: <span className="text-[#00f0ff]">[&apos;gRPC&apos;, &apos;Pusher&apos;, &apos;Socket&apos;]</span>,
                </div>
                <div className="pl-3">
                  state: <span className="text-[#ff2a85]">&apos;BLoC • Riverpod • GetX&apos;</span>,
                </div>
                <div>);</div>
              </div>

              {/* Bottom Verification Pills */}
              <div className="mt-4 grid grid-cols-2 gap-2.5 font-mono text-xs">
                <div className="flex items-center gap-2 px-3 py-2 bg-[#05050a] border border-[#fcee0a]/30 text-[#fcee0a] cyber-chamfer-sm">
                  <CheckCircle2 size={14} /> 8+ PLAY STORE
                </div>
                <div className="flex items-center gap-2 px-3 py-2 bg-[#05050a] border border-[#00f0ff]/30 text-[#00f0ff] cyber-chamfer-sm">
                  <SiFlutter size={14} /> iOS &amp; ANDROID
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
