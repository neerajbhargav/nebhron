import { loadAsciiBackground } from "@/lib/ascii-backgrounds";
import {
  getFeaturedBundles,
  getCatalogStats,
  buildSearchItems,
} from "@/lib/catalog";
import { HomeClient } from "@/components/HomeClient";

export default function Home() {
  const heroAscii = loadAsciiBackground("hero-field");
  const signalAscii = loadAsciiBackground("wave-signal");
  const featured = getFeaturedBundles();
  const stats = getCatalogStats();
  const searchItems = buildSearchItems().map((i) => ({
    slug: i.slug,
    name: i.name,
    type: i.type,
    description: i.description ?? "",
    href: i.href,
    install: i.install,
    verified: i.verified,
  }));

  return (
    <HomeClient
      featured={featured}
      stats={stats}
      searchItems={searchItems}
      heroAscii={heroAscii}
      signalAscii={signalAscii}
    />
  );
}
