import { Navbar } from "@/components/Navbar";
import { TickerBar } from "@/components/TickerBar";
import { HeroBanner } from "@/components/HeroBanner";
import { CasinoGrid } from "@/components/CasinoGrid";
import { CasinoProviders } from "@/components/CasinoProviders";
import { UpcomingEvents } from "@/components/UpcomingEvents";
import { BottomNav } from "@/components/BottomNav";
import { Footer } from "@/components/Footer";
import { WelcomePopup } from "@/components/WelcomePopup";
import casinoSidebar from "@/assets/casino-sidebar.jpg";
import { FloatingSupportButtons } from "@/components/FloatingSupportButtons";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <WelcomePopup />
      <Navbar />
      <TickerBar />

      {/* Main layout: sidebar + content */}
      <div className="flex">
        {/* Left sidebar - casino girl (desktop only) */}
        <div className="hidden lg:block w-[200px] shrink-0">
          <img
            src={casinoSidebar}
            alt="Casino"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Main content */}
        <div className="flex-1 min-w-0 pb-16 md:pb-0">
          <HeroBanner />
          <CasinoGrid />
          <CasinoProviders />
          <UpcomingEvents />
        </div>
      </div>

      <Footer />
      <FloatingSupportButtons />
      <BottomNav />
    </div>
  );
};

export default Index;
