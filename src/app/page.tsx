import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/home/Hero";
import { Gallery } from "@/components/home/Gallery";
import { PainPoints } from "@/components/home/PainPoints";
import { Solutions } from "@/components/home/Solutions";
import { HowItWorks } from "@/components/home/HowItWorks";
import { TrustStats } from "@/components/home/TrustStats";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-cream">
      <Header variant="marketing" />
      <Hero />
      <Gallery />
      <PainPoints />
      <Solutions />
      <HowItWorks />
      <TrustStats />
      <Footer />
    </div>
  );
}
