"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, Github, Send, CheckCircle2 } from "lucide-react";
import { profile } from "@/data/portfolio";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject || `Flutter Project Inquiry from ${name || "Portfolio"}`
    );
    const mailBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${profile.email}?subject=${mailSubject}&body=${mailBody}`;
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="contact" className="py-24 bg-[#070710]/75 relative border-t border-[#fcee0a]/20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-center max-w-2xl mx-auto"
        >
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#ff2a85] mb-2 block">
            06. OPEN_COMMS // 連絡先
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-black text-white uppercase tracking-wide mb-3">
            Establish <span className="text-[#00f0ff]">Connection</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-medium">
            Ready to build your next Flutter mobile app or join your engineering squad.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-4 p-4 bg-[#0b0b16] border border-white/15 hover:border-[#fcee0a] transition-all group cyber-chamfer-sm"
            >
              <div className="p-3 bg-[#fcee0a]/15 text-[#fcee0a] group-hover:bg-[#fcee0a] group-hover:text-black transition-colors cyber-chamfer-sm">
                <Mail size={20} />
              </div>
              <div className="min-w-0">
                <span className="block text-[10px] font-mono uppercase tracking-wider text-slate-400">
                  DIRECT_MAIL
                </span>
                <span className="text-sm sm:text-base font-semibold text-white truncate block">
                  {profile.email}
                </span>
              </div>
            </a>

            <a
              href={profile.phoneHref}
              className="flex items-center gap-4 p-4 bg-[#0b0b16] border border-white/15 hover:border-[#00f0ff] transition-all group cyber-chamfer-sm"
            >
              <div className="p-3 bg-[#00f0ff]/15 text-[#00f0ff] group-hover:bg-[#00f0ff] group-hover:text-black transition-colors cyber-chamfer-sm">
                <Phone size={20} />
              </div>
              <div>
                <span className="block text-[10px] font-mono uppercase tracking-wider text-slate-400">
                  VOICE / WHATSAPP
                </span>
                <span className="text-sm sm:text-base font-semibold text-white">{profile.phone}</span>
              </div>
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 bg-[#0b0b16] border border-white/15 hover:border-white transition-all group cyber-chamfer-sm"
            >
              <div className="p-3 bg-white/10 text-white group-hover:bg-white group-hover:text-black transition-colors cyber-chamfer-sm">
                <Github size={20} />
              </div>
              <div>
                <span className="block text-[10px] font-mono uppercase tracking-wider text-slate-400">
                  GITHUB_REPO
                </span>
                <span className="text-sm sm:text-base font-semibold text-white">
                  github.com/ashiq2002
                </span>
              </div>
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 bg-[#0b0b16] border border-white/15 hover:border-[#ff2a85] transition-all group cyber-chamfer-sm"
            >
              <div className="p-3 bg-[#ff2a85]/15 text-[#ff2a85] group-hover:bg-[#ff2a85] group-hover:text-white transition-colors cyber-chamfer-sm">
                <Linkedin size={20} />
              </div>
              <div>
                <span className="block text-[10px] font-mono uppercase tracking-wider text-slate-400">
                  LINKEDIN_NET
                </span>
                <span className="text-sm sm:text-base font-semibold text-white">
                  MD. Ashiq Hossain
                </span>
              </div>
            </a>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-[#0b0b16] border border-[#00f0ff]/35 p-6 sm:p-8 space-y-4 cyber-chamfer"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                className="w-full bg-[#05050a] border border-white/15 px-4 py-3.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#fcee0a] transition-colors font-medium"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your Email"
                className="w-full bg-[#05050a] border border-white/15 px-4 py-3.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#fcee0a] transition-colors font-medium"
              />
            </div>

            <input
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Mission Subject (e.g. Flutter App Development)"
              className="w-full bg-[#05050a] border border-white/15 px-4 py-3.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00f0ff] transition-colors font-medium"
            />

            <textarea
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Transmit your app requirements, timeline, or role details..."
              className="w-full bg-[#05050a] border border-white/15 px-4 py-3.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#ff2a85] transition-colors resize-none font-medium"
            />

            <button
              type="submit"
              className="w-full py-3.5 bg-[#fcee0a] text-black font-display font-extrabold text-sm uppercase tracking-wider hover:bg-[#00f0ff] transition-all flex items-center justify-center gap-2 cursor-pointer cyber-chamfer-sm"
            >
              {sent ? (
                <>
                  <CheckCircle2 size={18} /> Transmitting to Email Client...
                </>
              ) : (
                <>
                  <Send size={17} /> Transmit Message
                </>
              )}
            </button>
          </form>
        </div>

        <footer className="mt-20 pt-8 border-t border-white/10 text-center text-slate-500 text-xs font-mono uppercase tracking-widest">
          <p>
            © {new Date().getFullYear()} {profile.name} {"//"} FLUTTER_APP_DEVELOPER {"//"} NEO-DHAKA
          </p>
        </footer>
      </div>
    </section>
  );
}
