import Navbar from "@/components/Navbar";
import Section from "@/components/Section";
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
      <Navbar />
      <LearnPageClient lessonsByCategory={lessonsByCategory} />
      <Footer />
    </div>
  );
};

export default LearnPage;
