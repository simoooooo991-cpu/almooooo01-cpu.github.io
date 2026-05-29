import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { TrustBar } from "@/components/site/TrustBar";
import { CareBoxes } from "@/components/site/CareBoxes";
import { SubscriptionPlans } from "@/components/site/SubscriptionPlans";
import { VipClub } from "@/components/site/VipClub";
import { HowItWorks } from "@/components/site/HowItWorks";
import { FindRoutine } from "@/components/site/FindRoutine";
import { FaqPreview } from "@/components/site/FaqPreview";
import { FinalCta } from "@/components/site/FinalCta";
import { Footer } from "@/components/site/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <CareBoxes />
        <SubscriptionPlans />
        <VipClub />
        <HowItWorks />
        <FindRoutine />
        <FaqPreview />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
