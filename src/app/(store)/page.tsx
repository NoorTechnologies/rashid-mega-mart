import Footer from "@/components/Footer";
import HeroSection from "@/components/home/HeroSection";
import MeetDevelopersCTA from "@/components/home/MeetDevelopersCTA";
import GroceryKitCarousel from "@/components/home/GroceryKitCarousel";
import GroceryBagScrollSection from "@/components/home/GroceryBagScrollSection";
import FAQSection from "@/components/home/FAQSection";
import GoogleReviewsSection from "@/components/home/GoogleReviewsSection";
import ReferAndEarnCard from "@/components/referral/ReferAndEarnCard";

export default function HomePage() {
  return (
    <>
<HeroSection />
      <MeetDevelopersCTA />
      {/* Official Technology Partner Banner */}
      <section aria-label="Official Technology Partner" className="mx-auto mt-6 max-w-6xl px-3 sm:mt-10 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-[#800020]/15 bg-[#FAF7EF] shadow-[0_8px_24px_rgba(32,24,14,0.06)]">
          <img
            src="/images/tech-partner-banner.png"
            alt="Rashid Mega Mart Official Technology Partner â€” Al Noor Technologies, Rewa, MP"
            loading="lazy"
            className="block h-auto w-full object-contain object-center"
          />
        </div>
      </section>
      <GroceryKitCarousel />
      <ReferAndEarnCard referralCode="RASHID50" />
      <GroceryBagScrollSection />
      <FAQSection />
      <GoogleReviewsSection />
      <Footer />
    </>
  );
}
