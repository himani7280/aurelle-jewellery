import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import NewArrivalsSection from "@/components/NewArrivalsSection";
import JewellerySection from "@/components/JewellerySection";
import CollectionsSection from "@/components/CollectionsSection";
import BridalSection from "@/components/BridalSection";
import CraftsmanshipSection from "@/components/CraftsmanshipSection";
import AppointmentSection from "@/components/AppointmentSection";
import { HOME_COMPONENTS, HomeComponentKey } from "@/data/data";

export default function HomePage() {
  // Render home sections dynamically from template configuration
  const renderSection = (key: HomeComponentKey) => {
    switch (key) {
      case "Hero":
        return <HeroSection key={key} />;
      case "About":
        return <AboutSection key={key} />;
      case "NewArrivals":
        return <NewArrivalsSection key={key} />;
      case "Jewellery":
        return <JewellerySection key={key} />;
      case "Collections":
        return <CollectionsSection key={key} />;
      case "Bridal":
        return <BridalSection key={key} />;
      case "GoldDiamond":
        return <CraftsmanshipSection key={key} />;
      case "Contact":
        return <AppointmentSection key={key} />;
    }
  };

  return <>{HOME_COMPONENTS.map((entry) => renderSection(entry.key))}</>;
}
