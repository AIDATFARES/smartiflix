"use client";

import Link from "next/link";
import { 
  Baby, 
  Check, 
  Film, 
  Globe2, 
  Layers3, 
  Monitor, 
  Newspaper, 
  Sparkles, 
  Trophy, 
  Tv, 
  Zap, 
  CirclePlay,
  Radio
} from "lucide-react";
import { motion } from "framer-motion";
import BrandMarquee from "@/components/home/BrandMarquee";

// Category Overview Cards (matching reference image)
const categoryCards = [
  {
    icon: Trophy,
    title: "Sports Channels",
    items: [
      "Football, basketball, UFC, boxing, F1, and more",
      "HD/FHD and 4K 60FPS streams available",
      "Sky Sports, TNT, BeIN, ESPN, DAZN & PPV"
    ],
    count: "12,500+ Channels",
    tag: "MOST POPULAR"
  },
  {
    icon: Film,
    title: "Movie & VOD Content",
    items: [
      "Premium movie networks & cinema channels",
      "Curated 4K VOD library updated daily",
      "HBO, Cinemax, Sky Cinema, Starz & VOD"
    ],
    count: "200,000+ VODs"
  },
  {
    icon: Newspaper,
    title: "News Channels",
    items: [
      "Global, national and regional news networks",
      "24/7 breaking news and special live coverage",
      "BBC News, CNN, Sky News, Fox, CNBC, Bloomberg"
    ],
    count: "3,200+ Channels"
  },
  {
    icon: Baby,
    title: "Kids & Family",
    items: [
      "Cartoons, learning & family entertainment",
      "Dedicated child-friendly programming",
      "Disney, Cartoon Network, Nickelodeon, Boomerang"
    ],
    count: "2,800+ Channels"
  },
  {
    icon: Monitor,
    title: "Entertainment",
    items: [
      "Reality TV, variety, music, lifestyle & drama",
      "Popular everyday cable and satellite networks",
      "US, UK, Canadian & European top entertainment"
    ],
    count: "15,000+ Channels"
  },
  {
    icon: Globe2,
    title: "International",
    items: [
      "150+ country packages & regional channels",
      "Local sports, news, culture & native audio",
      "Europe, Americas, MENA, Asia & Africa"
    ],
    count: "+50,000 Channels"
  },
  {
    icon: Layers3,
    title: "Series & Shows",
    items: [
      "Latest released seasons with daily updates",
      "Complete boxsets, timeless classics & VOD",
      "Netflix, Amazon, Apple TV+, HBO Max & Disney+"
    ],
    count: "+120,000 Films & Series"
  }
];

export default function ChannelsPage() {

  return (
    <main className="min-h-screen bg-background text-text-primary pt-24 pb-24 relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-[10%] left-[5%] w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(227,36,77,0.06)_0%,transparent_65%)] rounded-full pointer-events-none z-0" />
      <div className="absolute top-[40%] right-[5%] w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(248,104,126,0.04)_0%,transparent_65%)] rounded-full pointer-events-none z-0" />

      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        
        {/* Header Banner */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex rounded-full border border-[#E3244D]/30 bg-[#E3244D]/5 px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#E3244D] mb-6"
          >
            <Radio className="w-3.5 h-3.5 mr-2 text-[#E3244D] animate-pulse inline" />
            <span>+50,000 CHANNELS · +120,000 FILMS &amp; SERIES · 200,000+ VODS</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-2 text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.05] tracking-tight"
          >
            <span className="block text-text-primary">Popular Smartiflix</span>
            <span className="mt-1 block text-[#E3244D]">Live Channels &amp; VOD.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-text-secondary leading-relaxed"
          >
            Browse our full channel lineup featuring live sports, movies, news, entertainment, and on-demand series in 4K &amp; HD quality from over 150+ countries.
          </motion.p>
        </div>

        {/* SECTION 1: Category Cards Grid (Matching User Reference Image) */}
        <section className="mb-20">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {categoryCards.map((category, index) => {
              const Icon = category.icon;

              return (
                <motion.article
                  key={category.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  className="relative min-h-[240px] rounded-2xl border-2 border-border-subtle bg-background px-6 pb-6 pt-14 shadow-sm hover:border-[#E3244D] hover:shadow-lg hover:shadow-[#E3244D]/10 transition-all duration-300 group"
                >
                  {/* Top Floating Badge Icon */}
                  <span className="absolute left-1/2 top-0 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-[#E3244D] text-white shadow-md shadow-[#E3244D]/30 group-hover:scale-110 group-hover:bg-primary-500 transition-transform">
                    <Icon className="h-6 w-6" strokeWidth={2.5} />
                  </span>

                  {/* Optional Popular Tag */}
                  {category.tag && (
                    <span className="absolute right-3 top-3 rounded-full bg-background px-2.5 py-0.5 text-[9px] font-black uppercase tracking-wider text-white shadow-sm">
                      {category.tag}
                    </span>
                  )}

                  <h2 className="text-center text-xl font-extrabold text-text-primary tracking-wide">
                    {category.title}
                  </h2>

                  <ul className="mt-4 space-y-2.5">
                    {category.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-text-secondary leading-tight">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E3244D]" strokeWidth={2.5} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 pt-4 border-t border-border-subtle flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">Total Available</span>
                    <span className="text-xs font-black text-[#E3244D]">{category.count}</span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* SECTION: Channel Brand Marquee Strip */}
        <section className="mb-16 rounded-2xl overflow-hidden border border-border-subtle shadow-sm">
          <BrandMarquee />
        </section>



        {/* SECTION 3: CTA Bottom Box */}
        <section className="mt-16 bg-[#E3244D]/5 rounded-3xl border-2 border-[#E3244D]/20 p-8 sm:p-12 text-center shadow-lg relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto">
            <CirclePlay className="w-10 h-10 text-[#E3244D] mx-auto mb-4 animate-bounce" />
            <h2 className="text-3xl font-black uppercase text-text-primary">Ready to start watching?</h2>
            <p className="mt-3 text-text-secondary text-sm sm:text-base leading-relaxed">
              Choose your subscription plan to receive instant access credentials on WhatsApp within minutes.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/pricing"
                className="px-8 py-4 rounded-full bg-background text-white font-black text-sm uppercase tracking-wider hover:bg-[#E3244D] transition-colors"
              >
                View IPTV Subscription Plans
              </Link>
              <a
                href="https://wa.me/213552069874?text=Hello,%20I%20would%20like%20to%20request%20a%20free%20trial%20for%20smartiflix%20IPTV."
                target="_blank"
                rel="noreferrer"
                className="px-8 py-4 rounded-full bg-background border-2 border-border-subtle text-text-primary font-black text-sm uppercase tracking-wider hover:border-[#E3244D] transition-colors"
              >
                Get Free Trial via WhatsApp
              </a>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
