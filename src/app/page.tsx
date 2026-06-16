import ScrollScrubHero from "@/components/ScrollScrubHero";
import FeaturedWork from "@/components/FeaturedWork";
import PullQuote from "@/components/PullQuote";
import PortfolioRail from "@/components/PortfolioRail";
import FourTenets from "@/components/FourTenets";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <ScrollScrubHero />
      <FeaturedWork />
      <PullQuote />
      <PortfolioRail />
      <FourTenets />
      <CTA />
      <Footer />
    </main>
  );
}
