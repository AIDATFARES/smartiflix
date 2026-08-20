import Link from "next/link";
import Image from "next/image";
import DeviceSetupGuide from "@/components/installation/DeviceSetupGuide";
import BrandMarquee from "@/components/home/BrandMarquee";
import { Clock3, Download, Headphones, Link2, Monitor, PlayCircle } from "lucide-react";

export const metadata = {
  title: "Easy IPTV Installation Guide – Quick Device Setup | Smartiflix",
  description: "Follow our simple step-by-step IPTV installation guide to set up Smartiflix on any device. Easy configuration for Smart TVs, Firestick, Android, and Apple devices in minutes.",
  alternates: {
    canonical: "/installation",
  },
};


export default function Installation() {
  return (
    <main className="mx-auto w-full max-w-[1440px] flex-grow px-5 pb-20 pt-12 sm:px-8 md:px-12 text-format-technical">
      <header className="mx-auto mb-16 max-w-3xl text-center sm:mb-20">
        <span className="inline-flex rounded-full border border-primary-400/35 bg-primary-400/[0.06] px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-primary-300">Installation Guide</span>
        <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.05] tracking-tight">
          <span className="block text-text-primary">How to Setup IPTV Service</span>
          <span className="mt-1 block text-[#E3244D]">On Any Device Quickly.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-6 text-text-secondary">Comprehensive step-by-step instructions to configure Smartiflix on all your devices.</p>
        <p className="mx-auto mt-2 max-w-2xl text-base leading-6 text-text-secondary">Smartiflix works on Smart TVs, Firestick, Android, iOS, MAG, and more. New to Smartiflix? Check <Link className="font-semibold text-primary-400 hover:text-primary-300" href="/pricing">Smartiflix Pricing</Link>, or browse the <Link className="font-semibold text-primary-400 hover:text-primary-300" href="/channels">Smartiflix Channel List</Link> before you start.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-x-9 gap-y-4 text-sm font-semibold text-text-secondary">
          <span className="inline-flex items-center gap-2"><Monitor className="h-4 w-4 text-primary-400" />15+ Devices Supported</span>
          <span className="inline-flex items-center gap-2"><Clock3 className="h-4 w-4 text-primary-300" />5–15 Minutes Setup</span>
          <span className="inline-flex items-center gap-2"><Headphones className="h-4 w-4 text-primary-400" />24/7 Support Available</span>
        </div>
      </header>

      <section className="mb-20 border-y border-border-subtle/[0.07] bg-background/[0.02] py-14 sm:mb-24 sm:py-16">
        <div className="mx-auto max-w-[1000px] px-5">
          <header className="mx-auto mb-10 max-w-[560px] text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-text-primary">Quick Start Guide</h2>
            <p className="mt-3 text-text-secondary">Get started with Smartiflix quickly and easily in three straightforward steps.</p>
          </header>
          <div className="grid gap-8 md:grid-cols-3">
            <QuickStartCard icon={Download} step="1" title="Download App">Download and install a suitable IPTV player app on your device from the app store or the official site.</QuickStartCard>
            <QuickStartCard icon={Link2} step="2" title="Add M3U URL">Input your Smartiflix M3U playlist URL and EPG URL, which are included in your welcome email.</QuickStartCard>
            <QuickStartCard icon={PlayCircle} step="3" title="Start Streaming">Gain immediate access to live channels, movies and TV shows in stunning 4K quality.</QuickStartCard>
          </div>

          {/* Apps Platform Logos Banner */}
          <div className="mt-16 border-t border-border-subtle/[0.05] pt-12">
            <p className="text-center text-sm font-bold tracking-widest text-text-secondary uppercase mb-8">Supported on all your favorite devices</p>
            <BrandMarquee 
              imagesFolder="devices" 
              images={[
                "Amazon-Fire-tv-stick-krooz-tv.webp",
                "Apple-TV-krooz-tv.webp",
                "hisense-krooz-tv.webp",
                "iptv-smarter-krooz-tv.webp",
                "LG-smart-krooz-tv.webp",
                "Shield-krooz-tv.webp",
                "Smart-android-tv-krooz-tv.webp",
                "sony-select-krooz-tv.webp",
                "Tv-media-boxs-krooz-tv.webp",
                "Windows-krooz-tv.webp",
                "xbox-live-krooz-tv.webp"
              ]}
              cardClassName="flex-shrink-0 w-[160px] h-[80px] md:w-[220px] md:h-[100px] relative bg-white border border-border-subtle rounded-2xl p-4 md:p-6 hover:border-primary-300 transition-all duration-300 shadow-md flex items-center justify-center"
              imageClassName="object-contain drop-shadow-sm"
            />
          </div>
        </div>
      </section>

      <DeviceSetupGuide />

      <section className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-bold text-text-primary">Need help with setup?</h2>
        <p className="mt-2 text-text-secondary">Our support team is available 24/7 to assist you with installation.</p>
        <Link className="mt-5 inline-flex items-center gap-2 rounded-full border border-primary-400/40 bg-primary-500/10 px-7 py-3 font-semibold text-primary-200 transition-colors hover:bg-primary-500/20" href="/contact">
          Contact Support
        </Link>
      </section>
    </main>
  );
}

function QuickStartCard({ children, icon: Icon, step, title }: { children: React.ReactNode; icon: typeof Download; step: string; title: string }) {
  return (
    <article className="flex flex-col rounded-2xl border-2 border-primary-500 bg-background overflow-hidden shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="p-7 text-center flex-1 flex flex-col items-center">
        <Icon className="h-10 w-10 text-primary-400 mb-5" strokeWidth={1.5} />
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E3244D] text-sm font-extrabold text-white shadow-md mb-3">{step}</span>
        <h3 className="text-xl font-bold text-text-primary">{title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-text-secondary">{children}</p>
      </div>
    </article>
  );
}
