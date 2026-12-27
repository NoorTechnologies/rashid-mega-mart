import HeroSection from "@/components/home/HeroSection";
import BrandMarquee from "@/components/home/BrandMarquee";
import GroceryKitCarousel from "@/components/home/GroceryKitCarousel";
import GroceryBagScrollSection from "@/components/home/GroceryBagScrollSection";
import FAQSection from "@/components/home/FAQSection";
import GoogleReviewsSection from "@/components/home/GoogleReviewsSection";
import ReferAndEarnCard from "@/components/referral/ReferAndEarnCard";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      {/* Official Technology Partner Banner */}
      <section aria-label="Official Technology Partner" className="mt-6 sm:mx-auto sm:mt-10 sm:max-w-6xl sm:px-4">
        <div className="overflow-hidden border-y border-[#800020]/15 bg-[#FAF7EF] shadow-sm sm:rounded-2xl sm:border">
          <img
            src="/images/tech-partner-banner.png"
            alt="Rashid Mega Mart Official Technology Partner — Al Noor Technologies, Rewa, MP"
            loading="lazy"
            className="block min-h-[210px] w-full object-cover object-center sm:min-h-0 sm:h-auto"
          />
        </div>
      </section>
      <BrandMarquee />
      <GroceryKitCarousel />
      <ReferAndEarnCard referralCode="RASHID50" />
      <GroceryBagScrollSection />
      <FAQSection />
      <GoogleReviewsSection />
    </>
  );
}
