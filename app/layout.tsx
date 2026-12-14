import type { Metadata } from "next";
import { Orbitron, Rajdhani, JetBrains_Mono, Rubik_Glitch } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  variable: "--font-display",
  subsets: ["latin"],
});

const rajdhani = Rajdhani({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const rubikGlitch = Rubik_Glitch({
  variable: "--font-glitch",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "ASHIQ.DEV // Flutter App Developer • Cyber-Anime Portfolio",
  description:
    "Portfolio of MD. Ashiq Hossain — Flutter App Developer building high-performance cross-platform mobile apps, real-time gRPC/Pusher systems, and sleek mobile UIs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${rajdhani.variable} ${orbitron.variable} ${jetbrainsMono.variable} ${rubikGlitch.variable} antialiased bg-[#05050a] text-slate-100`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
