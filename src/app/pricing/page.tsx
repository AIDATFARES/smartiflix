import PricingPageContent from "@/components/pricing/PricingPageContent";

export const metadata = {
  title: "IPTV Pricing & Subscription Plans – Premium 4K Access | Smartiflix",
  description: "Choose your premium IPTV subscription plan with Smartiflix. Enjoy flexible pricing, instant setup, 24/7 support, and full access to live TV, sports, and VOD. View plans now!",
  alternates: {
    canonical: "/pricing",
  },
};


export default function PricingPage() {
  return (
    <main className="flex-grow pt-4">
      <PricingPageContent />
    </main>
  );
}
