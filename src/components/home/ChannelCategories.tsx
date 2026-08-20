import { Monitor, Layers, Film, Zap, Smartphone, Globe2, ShieldCheck } from "lucide-react";

export default function ChannelCategories() {
  const topFeatures = [
    {
      icon: Monitor,
      title: "4K ULTRA HD STREAMING",
      desc: "Immerse yourself in sports and entertainment with native 4K, Full HD, and HD streams. Our advanced anti-freeze technology guarantees a seamless, buffer-free viewing experience on every device.",
      tags: ["4K UHD", "FULL HD", "ANTI-FREEZE"],
    },
    {
      icon: Layers,
      title: "50,000+ LIVE CHANNELS",
      desc: "Unlock global entertainment with over 50,000 live channels spanning premium sports, international news, cinema, and kids' programming. Never miss a moment of your favorite broadcasts.",
      tags: ["160+ COUNTRIES", "SPORTS", "NEWS", "KIDS"],
    },
    {
      icon: Film,
      title: "200,000+ VODS",
      desc: "Dive into a massive on-demand library featuring the latest blockbuster movies, trending TV series, and exclusive documentaries—updated daily and available instantly.",
      tags: ["MOVIES", "SERIES", "REPLAYS", "UPDATED DAILY"],
    },
  ];

  const bottomFeatures = [
    {
      icon: Zap,
      title: "Instant Activation",
      desc: "Your subscription is activated within minutes.",
    },
    {
      icon: Smartphone,
      title: "All Devices Supported",
      desc: "Smart TV, Android, iOS, Mac, Fire Stick, PC, and more.",
    },
    {
      icon: Globe2,
      title: "Works Worldwide",
      desc: "Enjoy Smartiflix wherever you are, on any connection.",
    },
    {
      icon: ShieldCheck,
      title: "99.9% Uptime",
      desc: "Reliable servers with stable, buffer-free streaming.",
    },
  ];

  return (
    <section className="relative z-10 bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-4xl text-center">
          <span className="inline-block py-1.5 px-4 rounded-full bg-[#E3244D]/10 text-[#E3244D] font-bold text-xs tracking-widest uppercase mb-6 border border-[#E3244D]/20">
            Premium Features
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-text-primary tracking-tight leading-[1.1] animate-fade-up">
            Everything You Need for the <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E3244D] to-[#F8687E]">
              Ultimate Viewing Experience.
            </span>
          </h2>
        </div>

        {/* Feature Grid */}
        <div className="flex flex-col gap-6 animate-fade-up" style={{ animationDelay: '0.1s', animationFillMode: 'both' }}>
          
          {/* Top Row: 3 Large Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {topFeatures.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={idx} 
                  className="flex flex-col rounded-2xl border border-[#E3244D] bg-background p-6 sm:p-8 shadow-[0_0_35px_rgba(227,36,77,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(227,36,77,0.35)]"
                >
                  <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-[#E3244D]/10 text-[#E3244D] ring-1 ring-[#E3244D]/20">
                    <Icon className="h-7 w-7" strokeWidth={2} />
                  </div>
                  <h3 className="mb-3 text-xl font-black uppercase text-text-primary">{feature.title}</h3>
                  <p className="mb-8 flex-grow text-[15px] leading-relaxed text-text-secondary font-medium">
                    {feature.desc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {feature.tags.map((tag, tagIdx) => (
                      <span 
                        key={tagIdx} 
                        className="rounded-full border border-border-subtle bg-background-secondary px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-text-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Row: 4 Small Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bottomFeatures.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={idx} 
                  className="flex flex-col rounded-2xl border border-[#E3244D] bg-background p-6 shadow-[0_0_35px_rgba(227,36,77,0.25)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(227,36,77,0.35)]"
                >
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary-500/10 text-[#E66000] ring-1 ring-orange-200">
                    <Icon className="h-6 w-6" strokeWidth={2} />
                  </div>
                  <h3 className="mb-2 text-[17px] font-bold text-text-primary">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-text-secondary font-medium">
                    {feature.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
