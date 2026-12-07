import Navbar from "../../components/common/Navabr";
import Footer from "../../components/common/Footer";
import BannerSection from "../../components/Homesections/BannerSection";
import FindSupport from "../../components/Homesections/FindSupport";
import Providers from "../../components/Homesections/Providers";
import HowItWorks from "../../components/Homesections/HowItWorks";
import Pricing from "../../components/Homesections/Pricing";
import Funding from "../../components/Homesections/Funding";
import AboutUs from "../../components/Homesections/AboutUs";
import ForProviders from "../../components/Homesections/ForProviders";
import TrustSafety from "../../components/Homesections/TrustSafety";
import HelpSupport from "../../components/Homesections/HelpSupport";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <BannerSection />
        <FindSupport />
        <Providers />
        <HowItWorks />
        <Pricing />
        <Funding />
        <AboutUs />
        <ForProviders />
        <TrustSafety />
        <HelpSupport />
      </main>
      <Footer />
    </>
  );
}