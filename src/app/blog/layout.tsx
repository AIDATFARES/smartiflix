import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Premium IPTV Blog – Setup Guides, Tips & Streaming News | Smartiflix",
  description: "Read the latest IPTV guides, streaming tips, and troubleshooting tutorials on the Smartiflix blog. Learn how to optimize your setup and get the most out of your live TV experience.",
  alternates: {
    canonical: "/blog",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
