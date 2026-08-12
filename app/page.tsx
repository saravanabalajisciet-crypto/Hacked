import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Achievements from "@/components/Achievements";
import JourneyGallery from "@/components/JourneyGallery";
import Features from "@/components/Features";
import NotionPreview from "@/components/NotionPreview";
import GetIt from "@/components/GetIt";
import MarketplaceStatus from "@/components/MarketplaceStatus";
import SocialProof from "@/components/SocialProof";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Story />
        <Achievements />
        <JourneyGallery />
        <Features />
        <NotionPreview />
        <GetIt />
        <MarketplaceStatus />
        <SocialProof />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
