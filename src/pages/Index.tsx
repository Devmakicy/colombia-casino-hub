import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CasinoBrands from "@/components/CasinoBrands";
import FAQ from "@/components/FAQ";
import GamesInfo from "@/components/GamesInfo";
import LicenseInfo from "@/components/LicenseInfo";
import Footer from "@/components/Footer";
const Index = () => {
  return <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <CasinoBrands className="mx-0 py-0 rounded-sm" />
        <GamesInfo className="py-px my-[3px]" />
        <LicenseInfo />
        <FAQ />
      </main>
      <Footer />
    </div>;
};
export default Index;