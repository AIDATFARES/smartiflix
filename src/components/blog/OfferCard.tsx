import Link from "next/link";
import { CirclePlay } from "lucide-react";

export default function OfferCard({ variant }: { variant: 1 | 2 }) {
  const content = variant === 1 ? {
    title: "Experience NFL Live Like Never Before",
    description: "Get instant access to live sports networks in 4K & HD. Watch every game without interruptions.",
    btnText: "View Subscription Plans",
    btnLink: "/pricing",
  } : {
    title: "Ready For Game Day?",
    description: "Ensure a buffer-free experience with our premium IPTV servers. Get your credentials instantly via WhatsApp.",
    btnText: "Start Your Free Trial",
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
