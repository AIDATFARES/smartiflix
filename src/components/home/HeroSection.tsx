import Link from "next/link";
import { Monitor, Laptop, Smartphone, Tablet, List } from "lucide-react";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative pt-24 md:pt-32 pb-16 md:pb-20 flex items-center justify-center bg-background overflow-hidden text-center">

      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-interface-neon.webp"
          alt="Smartiflix Interface"
          priority
          fill
          quality={75}
          sizes="100vw"
          className="object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-background/70" />
      </div>

      <div className="relative z-10 max-w-[1000px] mx-auto px-6 flex flex-col items-center gap-6">

        {/* Top Tag */}
        <div className="inline-flex items-center border border-[#E3244D] rounded-full px-4 py-1.5 backdrop-blur-sm bg-background/40">
          <span className="w-2 h-2 rounded-full bg-[#F8687E] mr-2 animate-pulse"></span>
          <span className="text-[10px] sm:text-xs font-bold text-white tracking-widest uppercase">
            +7,500 Satisfied customers
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[80px] font-black tracking-tight leading-[1] text-white drop-shadow-2xl mt-4">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E3244D] to-[#F8687E]">Smartiflix</span><br />
          Premium IPTV in USA, Europe & Canada
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-white/90 font-medium max-w-[700px] mt-2 drop-shadow-lg leading-relaxed">
          Unlock a world of premium entertainment with Smartiflix. Stream over <Link href="/channels" title="Explore IPTV Channels" className="font-bold text-white hover:text-[#F8687E] underline decoration-white/30 underline-offset-4 hover:decoration-[#F8687E] transition-colors">50,000 live global channels</Link>, <strong>120,000 blockbuster movies</strong>, and VIP sports coverage in stunning 4K quality. Enjoy buffer-free viewing on any device—<span className="font-bold text-white"><Link href="/pricing" title="Smartiflix Premium Subscriptions" className="hover:text-[#F8687E] underline decoration-white/40 underline-offset-4 hover:decoration-[#F8687E] transition-colors">grab your premium subscription</Link> or <a href="https://wa.me/213552069874?text=Hello,%20I%20would%20like%20to%20request%20a%20free%20trial%20for%20smartiflix%20IPTV." target="_blank" rel="noreferrer" className="hover:text-[#F8687E] underline decoration-white/40 underline-offset-4 hover:decoration-[#F8687E] transition-colors">start a free trial today!</a></span>
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-5 mt-8 justify-center w-full sm:w-auto">
          <a
            href="https://wa.me/213552069874?text=Hello,%20I%20would%20like%20to%20request%20a%20free%20trial%20for%20smartiflix%20IPTV."
            target="_blank"
            rel="noreferrer"
            className="btn-primary-voltra py-4 px-8 text-sm sm:text-base font-bold flex items-center justify-center tracking-wider hover:scale-105"
          >
            GET 12 MONTHS — 2 MONTHS FREE &rarr;
          </a>
          <a
            href="#pricing"
            className="py-4 px-8 text-sm sm:text-base font-bold text-white bg-background-secondary border-2 border-border-subtle rounded-xl hover:border-[#F8687E] hover:bg-surface transition-all duration-300 flex items-center justify-center gap-2 tracking-wider hover:scale-105"
          >
            <List className="w-5 h-5 text-[#F8687E]" /> View Plans
          </a>
        </div>

        {/* Bottom Icons */}
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 text-white/90 mt-8">
          <div className="flex flex-col items-center gap-2 group hover:text-[#F8687E] transition-colors cursor-pointer">
            <Monitor className="h-6 w-6 sm:h-8 sm:w-8 stroke-[1.2]" />
            <span className="text-[10px] sm:text-xs font-semibold tracking-wider">Smart TV</span>
          </div>
          <div className="flex flex-col items-center gap-2 group hover:text-[#F8687E] transition-colors cursor-pointer">
            <Laptop className="h-6 w-6 sm:h-8 sm:w-8 stroke-[1.2]" />
            <span className="text-[10px] sm:text-xs font-semibold tracking-wider">Laptop / PC</span>
          </div>
          <div className="flex flex-col items-center gap-2 group hover:text-[#F8687E] transition-colors cursor-pointer">
            <Smartphone className="h-6 w-6 sm:h-8 sm:w-8 stroke-[1.2]" />
            <span className="text-[10px] sm:text-xs font-semibold tracking-wider">Android</span>
          </div>
          <div className="flex flex-col items-center gap-2 group hover:text-[#F8687E] transition-colors cursor-pointer">
            <Tablet className="h-6 w-6 sm:h-8 sm:w-8 stroke-[1.2]" />
            <span className="text-[10px] sm:text-xs font-semibold tracking-wider">IOS</span>
          </div>
          <div className="flex flex-col items-center gap-2 group hover:text-[#F8687E] transition-colors cursor-pointer">
            <Monitor className="h-6 w-6 sm:h-8 sm:w-8 stroke-[1.2]" />
            <span className="text-[10px] sm:text-xs font-semibold tracking-wider">Windows</span>
          </div>
        </div>

      </div>
    </section>
  );
}
