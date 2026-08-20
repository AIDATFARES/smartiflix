import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "IPTV FAQ & Support – Frequently Asked Questions | Smartiflix",
  description: "Have questions about our premium IPTV service? Find fast answers on setup, subscription plans, compatible devices, and troubleshooting in the official Smartiflix FAQ.",
  alternates: {
    canonical: "/faq",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
