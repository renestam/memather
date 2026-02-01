import Navbar from "@/components/Navbar";
import { getLessonMetasByCategory } from "@/lib/lessons";
import LearnPageClient from "./LearnPage.client";
import { categories, LessonCategory, LessonMetaEntry } from "@/lessons/lessons";
import Footer from "@/components/Footer";

const LearnPage = async () => {
  const lessonsByCategory = Object.fromEntries(
    await Promise.all(
      categories.map(async (category) => [
        category,
        await getLessonMetasByCategory(category),
      ])
    )
  ) as Record<LessonCategory, LessonMetaEntry[]>;

  return (
    <div className="min-h-dvh flex flex-col justify-between">
      <div className="hidden">Learn mental math with MeMather! Learn new concepts step by step with tons of lessons, learning theory and practicing real problems.</div>
      <Navbar />
      <LearnPageClient lessonsByCategory={lessonsByCategory} />
      <Footer />
    </div>
  );
};

export default LearnPage;
