import ResellerPageContent from "@/components/reseller/ResellerPageContent";

export const metadata = {
  title: "Best IPTV Reseller Program – Start Your Business | Smartiflix",
  description:
    "Join the high-margin Smartiflix IPTV Reseller Program. Get a premium control panel, flexible credit packages, and 24/7 dedicated support to grow your business fast. Start today!",
  alternates: {
    canonical: "/reseller",
  },
};

export default function ResellerPage() {
  return (
    <main className="flex-grow pt-4">
      <ResellerPageContent />
    </main>
  );
}
