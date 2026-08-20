import HowItWorksSection from "@/components/home/HowItWorksSection";
import Link from "next/link";
import { PlayCircle, ShieldCheck, Zap, Phone, MonitorSmartphone, Globe2, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "How Our IPTV Works – 3 Easy Steps to Start Streaming | Smartiflix",
  description: "Learn how easy it is to start streaming with Smartiflix. Discover our simple 3-step setup process to unlock premium live TV, sports, and movies on any device instantly.",
};

export default function HowItWorksPage() {
  return (
    <main className="flex-col flex min-h-screen bg-background">
      
      {/* Page Hero Header */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-b from-[#E3244D]/15 to-transparent z-0"></div>
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#E3244D]/20 blur-[120px] rounded-full z-0 pointer-events-none"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <span className="inline-block py-1.5 px-4 rounded-full bg-[#E3244D]/20 text-[#F8687E] font-bold text-xs tracking-widest uppercase mb-6 border border-[#F8687E]/30">
            Simple Setup Guide
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-black text-white tracking-tight leading-[1.1] mb-6">
            Start Streaming in <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E3244D] to-[#F8687E]">
              Under 5 Minutes
            </span>
          </h1>
          <p className="text-text-secondary text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            We've made cutting the cord as simple as possible. No technical skills required, no hardware to install, and absolutely zero hidden fees. Just choose a plan, connect your app, and dive into infinite entertainment.
          </p>
        </div>
      </section>

      {/* The Core Timeline Section (Reused from Homepage) */}
      <div className="bg-background">
        <HowItWorksSection />
      </div>

      {/* Why Choose Smartiflix - Pill Grid */}
      <section className="py-20 bg-background text-text-primary relative z-10 border-t border-border-subtle">
        <div className="max-w-[1000px] mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-10 uppercase">
            Why Choose <span className="text-[#E3244D]">Smartiflix</span>?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            
            {/* Pill 1 */}
            <div className="flex items-center gap-3 p-4 rounded-xl border border-border-subtle hover:border-[#E3244D]/40 hover:shadow-md transition-all bg-background">
              <ShieldCheck className="text-[#E3244D] shrink-0" size={20} />
              <span className="text-sm font-bold text-text-secondary">Secure & encrypted payments</span>
            </div>

            {/* Pill 2 */}
            <div className="flex items-center gap-3 p-4 rounded-xl border border-border-subtle hover:border-[#E3244D]/40 hover:shadow-md transition-all bg-background">
              <Zap className="text-[#E3244D] shrink-0" size={20} />
              <span className="text-sm font-bold text-text-secondary">Instant delivery within 5 mins</span>
            </div>

            {/* Pill 3 */}
            <div className="flex items-center gap-3 p-4 rounded-xl border border-border-subtle hover:border-[#E3244D]/40 hover:shadow-md transition-all bg-background">
              <Phone className="text-[#E3244D] shrink-0" size={20} />
              <span className="text-sm font-bold text-text-secondary">24/7 dedicated support</span>
            </div>

            {/* Pill 4 */}
            <div className="flex items-center gap-3 p-4 rounded-xl border border-border-subtle hover:border-[#E3244D]/40 hover:shadow-md transition-all bg-background">
              <MonitorSmartphone className="text-[#E3244D] shrink-0" size={20} />
              <span className="text-sm font-bold text-text-secondary">Works on all devices</span>
            </div>

            {/* Pill 5 */}
            <div className="flex items-center gap-3 p-4 rounded-xl border border-border-subtle hover:border-[#E3244D]/40 hover:shadow-md transition-all bg-background">
              <Globe2 className="text-[#E3244D] shrink-0" size={20} />
              <span className="text-sm font-bold text-text-secondary">150+ countries covered</span>
            </div>

            {/* Pill 6 */}
            <div className="flex items-center gap-3 p-4 rounded-xl border border-border-subtle hover:border-[#E3244D]/40 hover:shadow-md transition-all bg-background">
              <CheckCircle2 className="text-[#E3244D] shrink-0" size={20} />
              <span className="text-sm font-bold text-text-secondary">No contracts or hidden fees</span>
            </div>

          </div>
        </div>
      </section>

      {/* Large Solid CTA Block */}
      <section className="py-24 bg-gradient-to-r from-[#E3244D] to-[#F8687E] text-center relative z-10 shadow-[0_-10px_40px_rgba(227,36,77,0.2)]">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 uppercase tracking-tight drop-shadow-lg">
            Ready to Start Streaming?
          </h2>
          <p className="text-white/90 text-lg md:text-xl font-medium mb-10 max-w-2xl mx-auto drop-shadow-md">
            Join thousands of satisfied customers. Get instant access to +50,000 live channels, +120,000 films & series, and reliable VIP sports coverage.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="https://wa.me/213552069874?text=Hello,%20I%20would%20like%20to%20request%20a%20free%20trial%20for%20smartiflix%20IPTV." 
              target="_blank"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-base font-bold text-[#E3244D] bg-background rounded-xl shadow-xl hover:scale-105 hover:bg-surface-hover-secondary transition-all duration-300"
            >
              Get Free Trial &rarr;
            </Link>
            <Link 
              href="/#pricing" 
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-transparent border-2 border-white rounded-xl hover:bg-surface-hover/10 transition-all duration-300"
            >
              View All Plans
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
