import Link from "next/link";
import { ArrowRight, HelpCircle } from "lucide-react";

const faqs = [
  {
    id: 1,
    question: "1. What is Smartiflix?",
    answer: (
      <>
        Smartiflix is a premium IPTV service providing uninterrupted access to live television, on-demand movies, TV series, and exclusive sports networks in stunning 4K and HD quality. Explore our comprehensive{" "}
        <Link
          href="/channels-list"
          className="text-[#E3244D] font-semibold hover:text-[#F8687E] transition-colors"
        >
          live TV channels
        </Link>{" "}
        and{" "}
        <a
          href="#pricing"
          className="text-[#E3244D] font-semibold hover:text-[#F8687E] transition-colors"
        >
          IPTV subscription plans
        </a>
        .
      </>
    ),
  },
  {
    id: 2,
    question: "2. Do I need a subscription to use Smartiflix?",
    answer: (
      <>
        Yes, a premium subscription is required to unlock our full catalog. However, we offer a completely{" "}
        <a
          href="https://wa.me/213552069874?text=Hello,%20I%20would%20like%20to%20request%20a%20free%20trial%20for%20smartiflix%20IPTV."
          target="_blank"
          rel="noreferrer"
          className="text-[#E3244D] font-semibold hover:text-[#F8687E] transition-colors"
        >
          free trial
        </a>{" "}
        so you can experience the unmatched streaming quality before choosing one of our flexible{" "}
        <a
          href="#pricing"
          className="text-[#E3244D] font-semibold hover:text-[#F8687E] transition-colors"
        >
          subscription plans
        </a>
        .
      </>
    ),
  },
  {
    id: 3,
    question: "3. What devices are compatible with Smartiflix?",
    answer: (
      <>
        Smartiflix is fully compatible with almost all devices, including Smart TVs, Amazon Firestick, Android TV Boxes, smartphones, tablets, and popular apps like Tivimate or IPTV Smarters. Follow our simple step-by-step{" "}
        <Link
          href="/installation"
          className="text-[#E3244D] font-semibold hover:text-[#F8687E] transition-colors"
        >
          installation guides
        </Link>{" "}
        to get started in minutes.
      </>
    ),
  },
  {
    id: 4,
    question: "4. Can I watch on multiple devices at the same time?",
    answer: (
      <>
        Yes, we support multi-device streaming! When selecting your{" "}
        <a
          href="#pricing"
          className="text-[#E3244D] font-semibold hover:text-[#F8687E] transition-colors"
        >
          IPTV subscription plan
        </a>
        , you can add multiple device connections, making it the perfect choice for families or shared households who want to watch different channels simultaneously.
      </>
    ),
  },
  {
    id: 5,
    question: "5. Can I watch sports on Smartiflix?",
    answer: (
      <>
        Absolutely. We offer a wide selection of live sports channels, including major leagues and international events. Explore our full{" "}
        <Link
          href="/channels-list"
          className="text-[#E3244D] font-semibold hover:text-[#F8687E] transition-colors"
        >
          channels catalog
        </Link>
        .
      </>
    ),
  },
  {
    id: 6,
    question: "6. What payment methods do you accept?",
    answer: (
      <>
        We accept a variety of secure payment methods, including major Credit Cards, PayPal, and Cryptocurrency (like Bitcoin). If you have specific payment requirements, please contact our{" "}
        <Link
          href="/contact"
          className="text-[#E3244D] font-semibold hover:text-[#F8687E] transition-colors"
        >
          support team
        </Link>
        .
      </>
    ),
  },
  {
    id: 7,
    question: "7. What kind of content is included?",
    answer: (
      <>
        Your subscription grants you VIP access to global live TV, premium sports networks, cinematic movies, trending TV series, and dedicated kids' programming, all available in up to 4K resolution. Dive deeper in our{" "}
        <Link
          href="/blog"
          className="text-[#E3244D] font-semibold hover:text-[#F8687E] transition-colors"
        >
          IPTV articles & guides
        </Link>
        .
      </>
    ),
  },
  {
    id: 8,
    question: "8. Do I need a VPN?",
    answer: (
      <>
        A VPN is not strictly necessary to use Smartiflix, as we have built-in secure streaming protocols. However, it is fully compatible if you prefer to use one for added privacy. Read our{" "}
        <Link
          href="/faq"
          className="text-[#E3244D] font-semibold hover:text-[#F8687E] transition-colors"
        >
          FAQ knowledge base
        </Link>{" "}
        for further details.
      </>
    ),
  },
];

export default function FAQSection() {
  return (
    <section className="py-20 bg-background text-text-primary relative z-10 border-t border-border-subtle overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block py-1.5 px-4 rounded-full bg-[#E3244D]/10 text-[#E3244D] font-bold text-xs tracking-widest uppercase mb-6 border border-[#E3244D]/20 animate-fade-up">
            SUPPORT & HELP
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-text-primary tracking-tight leading-[1.1] animate-fade-up">
            Frequently Asked <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E3244D] to-[#F8687E]">
              Questions (FAQ)
            </span>
          </h2>
          <p className="text-text-secondary text-sm sm:text-base mt-5 leading-relaxed max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: '0.1s', animationFillMode: 'both' }}>
            Find answers to common questions about our IPTV service, including{" "}
            <Link
              href="/pricing"
              className="text-[#E3244D] font-semibold hover:text-[#F8687E] transition-colors"
            >
              subscriptions
            </Link>
            ,{" "}
            <Link
              href="/channels"
              className="text-[#E3244D] font-semibold hover:text-[#F8687E] transition-colors"
            >
              channels
            </Link>
            , streaming quality, payments, and more. If you need further help, {" "}
            <Link
              href="/contact"
              className="text-[#E3244D] font-semibold hover:text-[#F8687E] transition-colors"
            >
              contact our support team
            </Link>
            .
          </p>
        </div>

        {/* 2-Column FAQ Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 max-w-[1140px] mx-auto">
          {faqs.map((faq, index) => (
            <div
              key={faq.id}
              className="flex flex-col rounded-2xl overflow-hidden border border-border-subtle bg-background shadow-xl hover:border-accent-border transition-colors animate-fade-up"
              style={{ animationDelay: `${0.2 + (index * 0.05)}s`, animationFillMode: 'both' }}
            >
              {/* Header Banner */}
              <div className="bg-surface border-b border-border-subtle px-5 py-4 flex items-center gap-3">
                <HelpCircle className="w-5 h-5 text-[#E3244D] shrink-0" />
                <h3 className="text-base sm:text-lg font-bold text-text-primary leading-snug">
                  {faq.question}
                </h3>
              </div>

              {/* Answer Content */}
              <div className="p-5 sm:p-6 text-sm sm:text-base text-text-secondary leading-relaxed flex-1 bg-background">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA to Knowledge Base */}
        <div className="mt-12 text-center animate-fade-up" style={{ animationDelay: '0.6s', animationFillMode: 'both' }}>
          <Link
            href="/faq"
            className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#E3244D] text-white font-bold text-xs sm:text-sm hover:bg-[#F8687E] transition-all duration-300 shadow-lg"
          >
            <span>View Complete FAQ Knowledge Base</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
