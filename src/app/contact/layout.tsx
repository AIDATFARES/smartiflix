import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Contact Us – 24/7 Premium IPTV Support | Smartiflix",
  description: "Need help with your IPTV subscription or have a question? Contact the Smartiflix support team anytime. We offer 24/7 customer service and fast assistance.",
  alternates: {
    canonical: "/contact",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
