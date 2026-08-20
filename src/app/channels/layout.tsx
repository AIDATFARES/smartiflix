import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Premium IPTV Channels List – Live TV, Sports & VOD | Smartiflix",
  description: "Explore our massive IPTV channels list with Smartiflix. Watch your favorite live TV, international channels, exclusive live sports, and thousands of movies in 4K & HD quality.",
  alternates: {
    canonical: "/channels",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
