import Footer from "@/components/Footer";
import HeroSection from "@/components/home/HeroSection";
import MeetDevelopersCTA from "@/components/home/MeetDevelopersCTA";
import GroceryKitCarousel from "@/components/home/GroceryKitCarousel";
import GroceryBagScrollSection from "@/components/home/GroceryBagScrollSection";
import FAQSection from "@/components/home/FAQSection";
import GoogleReviewsSection from "@/components/home/GoogleReviewsSection";

export default function HomePage() {
  return (
    <>
<HeroSection />
      <MeetDevelopersCTA />
      <GroceryKitCarousel />
      <GroceryBagScrollSection />
      <FAQSection />
      <GoogleReviewsSection />
      <Footer />
    </>
  );
}



