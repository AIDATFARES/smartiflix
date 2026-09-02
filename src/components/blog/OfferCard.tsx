import Link from "next/link";
import { CirclePlay } from "lucide-react";

export default function OfferCard({ variant }: { variant: 1 | 2 }) {
  const content = variant === 1 ? {
    title: "Experience Premium IPTV Streaming in 4K",
    description: "Get instant access to live channels, movies, and sports in crystal-clear 4K & HD. Watch without interruptions.",
    btnText: "View Subscription Plans",
    btnLink: "/pricing",
  } : {
    title: "Ready for Superior Picture Quality?",
    description: "Enjoy buffer-free streaming with our high-bitrate servers and premium bandwidth. Instant setup on all devices.",
    btnText: "Explore Smartiflix Plans",
    btnLink: "/pricing",
  };

  return (
    <div className="my-12 bg-[#E3244D]/5 rounded-3xl border-2 border-[#E3244D]/20 p-8 sm:p-12 text-center shadow-lg relative overflow-hidden not-prose">
      <div className="relative z-10 max-w-2xl mx-auto">
        <CirclePlay className="w-10 h-10 text-[#E3244D] mx-auto mb-4 animate-bounce" />
        <h3 className="text-2xl sm:text-3xl font-black uppercase text-text-primary mb-3 mt-0">{content.title}</h3>
        <p className="mt-0 mb-8 text-text-secondary text-sm sm:text-base leading-relaxed">
          {content.description}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href={content.btnLink}
            className="px-8 py-4 rounded-full bg-background text-text-primary font-black text-sm uppercase tracking-wider border-2 border-border-subtle hover:border-[#E3244D] transition-colors"
          >
            {content.btnText}
          </Link>
        </div>
      </div>
    </div>
  );
}
