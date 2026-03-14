import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function LoadingPage() {
    return (
    <div className="min-h-dvh flex flex-col justify-between">
      {/* seo/search result text */}
      <div className="hidden">Improve your mental math skills with MeMather! Follow tutorials, customize your practice, and battle against fellow Mathers around the globe!</div>

      <Navbar />

      <section className="">
        <div className="flex gap-3 items-center justify-center py-4 sm:pb-6">
          <h2 className="text-center">Loading...</h2>
        </div>
      </section>

      <Footer />
    </div>
  );
};
