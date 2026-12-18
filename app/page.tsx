import HeroSection from "@/components/HeroSection";
import FeatureStrip from "@/components/FeatureStrip";
import CategorySection from "@/components/CategorySection";
import BestSellersSection from "@/components/BestSellersSection";
import SummerSaleSection from "@/components/SummerSaleSection";
import TrustFeaturesSection from "@/components/TrustFeaturesSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeatureStrip />
      <CategorySection />
      <BestSellersSection/>
      <SummerSaleSection/>
      <TrustFeaturesSection/>
      
    </>
  );
}