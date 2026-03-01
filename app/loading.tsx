import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Section from "@/components/Section";

export default function LoadingPage() {
    return (
    <div className="min-h-dvh flex flex-col justify-between">
      {/* seo/search result text */}
      <div className="hidden">Improve your mental math skills with MeMather! Follow tutorials, customize your practice, and battle against fellow Mathers around the globe!</div>

      <Navbar />

      <Section>
        <div className="flex gap-3 items-center justify-center py-4 sm:pb-6">
          <h2>Loading...</h2>
        </div>
      </Section>

      <Footer />
    </div>
  );
};
