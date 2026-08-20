import HeroSection from "@/components/home/HeroSection";
import Link from "next/link";

export const metadata = {
  title: "Premium 4K IPTV Subscription – Best Live TV & VOD | Smartiflix",
  description: "Get the ultimate premium 4K IPTV subscription with Smartiflix. Stream +50,000 live channels, live sports, and +120,000 VOD movies & series without buffering. Experience it today!",
  alternates: {
    canonical: "/",
  },
};

import TopFeatureBar from "@/components/home/TopFeatureBar";
import BrandMarquee from "@/components/home/BrandMarquee";
import MovieStrips from "@/components/home/MovieStrips";
import ChannelCategories from "@/components/home/ChannelCategories";
import DeviceSupport from "@/components/home/DeviceSupport";
import ComparisonSection from "@/components/home/ComparisonSection";
import HowItWorksSection from "@/components/home/HowItWorksSection";
import PricingSection from "@/components/home/PricingSection";
import FAQSection from "@/components/home/FAQSection";
import LatestArticlesSection from "@/components/home/LatestArticlesSection";
import SupportCtaSection from "@/components/home/SupportCtaSection";

export default function Home() {
  return (
    <main className="flex-col flex min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Value Proposition */}
      <TopFeatureBar />
      <MovieStrips />

      {/* Sports Tape */}
      <div className="w-full bg-background pt-12 pb-2 relative z-20">
        <p className="text-center text-sm font-bold tracking-widest text-text-secondary uppercase mb-4">All Major Sports & Leagues Live</p>
      </div>
      <BrandMarquee 
        imagesFolder="dawryate2" 
        images={[
          "Untitled-design-50.webp", "Untitled-design-51.webp", "Untitled-design-52.webp", 
          "Untitled-design-53.webp", "Untitled-design-54.webp", "Untitled-design-55.webp", 
          "Untitled-design-56.webp", "Untitled-design-57.webp", "Untitled-design-58.webp"
        ]}
        cardClassName="flex-shrink-0 w-[140px] h-[200px] md:w-[200px] md:h-[280px] relative rounded-xl overflow-hidden shadow-2xl border border-border-subtle bg-background hover:border-[#E3244D]/60 transition-all duration-300 group"
        imageClassName="object-cover rounded-xl"
      />

      {/* Channel & Installation Quick Links */}
      <div className="w-full bg-background py-6 px-4 text-center border-t border-border-subtle relative z-20">
        <p className="text-center text-sm md:text-base text-text-secondary max-w-3xl mx-auto">
          Find the comprehensive <Link prefetch={false} className="font-semibold text-[#E3244D] hover:text-[#f44336]" href="/channels">Smartiflix Channel List</Link> or navigate to our <Link prefetch={false} className="font-semibold text-[#E3244D] hover:text-[#f44336]" href="/installation">Smartiflix Installation Guide</Link> for a quick start.
        </p>
      </div>

      <PricingSection />
      <ChannelCategories />

      {/* Device Support & How It Works */}
      <ComparisonSection />
      <DeviceSupport />
      
      {/* Device Logos Marquee */}
      <div className="w-full bg-background border-t border-border-subtle/[0.05] pt-12 pb-6 relative z-10">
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

      <HowItWorksSection />

      {/* Info & Articles */}
      <FAQSection />
      <LatestArticlesSection />

      {/* Social Proof & Conversion */}
      <SupportCtaSection />
    </main>
  );
}
