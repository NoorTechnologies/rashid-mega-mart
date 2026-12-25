import HeroSection from "@/components/home/HeroSection";
import BrandMarquee from "@/components/home/BrandMarquee";
import GroceryKitCarousel from "@/components/home/GroceryKitCarousel";
import HowItWorksSection from "@/components/home/HowItWorksSection";
import GroceryBagScrollSection from "@/components/home/GroceryBagScrollSection";
import FAQSection from "@/components/home/FAQSection";
import GoogleReviewsSection from "@/components/home/GoogleReviewsSection";
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandMarquee />
      <GroceryKitCarousel />
      <HowItWorksSection />
      <GroceryBagScrollSection />
      <FAQSection />
      <GoogleReviewsSection />
    </>
  );
}


