import { SignedIn, UserButton } from '@clerk/nextjs';
import { auth, currentUser } from '@clerk/nextjs/server';
import { getLastLessonOverall } from '@/services/lesson';
import { getCourseByPath, getLessonByPath, getLessonPathById, getNextLessonIdById } from '@/lib/lessons';
import { getCourseName } from '@/utils/courseName';

import Footer from '@/components/Footer';
import Section from '@/components/Section';
import Navbar from '@/components/Navbar';
import HomePageClient from './HomePageClient';
import { getLeaderboardPlayers } from '@/services/leaderboard';

const HomePage = async () => {
  // WELCOME MESSAGE
  const user = await currentUser();
  const welcomeMessage = !!user 
    ? `Hi, ${user?.firstName ?? user?.username}!`
    : 'Welcome to MeMather!';

  console.log(await getLeaderboardPlayers());
  
  // NEXT LESSON
  let nextLessonId = null;
  let nextLessonText = null;
  try {
    const lastLesson = await getLastLessonOverall();
    nextLessonId = lastLesson ? getNextLessonIdById(lastLesson.lessonId) : null;
    const lessonPath = getLessonPathById(nextLessonId);
    const { Content, meta } = await getLessonByPath(lessonPath);
    const nextLesson = { Content, meta };
    nextLessonText = `${getCourseName(getCourseByPath(lessonPath), true)}: ${nextLesson.meta.description}`;
  } catch {} 
  
  // CONTENT
  return (
    <div className="min-h-dvh flex flex-col justify-between">
      {/* seo/search result text */}
      <div className="hidden">Improve your mental math skills with MeMather! Follow tutorials, customize your practice, and battle against fellow Mathers around the globe!</div>

      <Navbar />

      <Section>
        <div className="flex gap-3 items-center py-4 sm:pb-6">
          <SignedIn>
            <div>
              <UserButton
                appearance={{
                  elements: {
                    userButtonAvatarBox: { width: 50, height: 50 },
                  },
                }}
              />
            </div>
          </SignedIn>
          <h1 className="pt-0 pb-1 sm:pb-2 pl-3.5 md:pl-1 text-2xl! min-[25rem]:text-3xl!">{welcomeMessage}</h1>
        </div>

        <HomePageClient 
          nextLessonId={nextLessonId}
          nextLessonText={nextLessonText}
          isAuthenticated={!!user}
        />
      </Section>

      <Footer />
    </div>
  );
};

export default HomePage;
