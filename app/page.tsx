import Footer from '@/components/Footer';
import Section from '@/components/Section';
import { SignedIn, UserButton } from '@clerk/nextjs';
import { auth, currentUser } from '@clerk/nextjs/server';
import Navbar from '@/components/Navbar';
import HomePageClient from './HomePageClient';
import { getLastLesson } from '@/services/lesson';
import { getNextLessonIdById } from '@/lib/lessons';

const HomePage = async () => {
  const { isAuthenticated } = await auth();
  const user = await currentUser();

  const welcomeMessage = isAuthenticated 
    ? `Welcome, ${user?.firstName ?? user?.username}!`
    : 'Welcome to MeMather!'

  let nextLessonId;
  try {
    const lastLesson = await getLastLesson();
    nextLessonId = lastLesson ? getNextLessonIdById(lastLesson.lessonId) : null;
  } catch (e) {
    nextLessonId = null
  }

  return (
    <div className="min-h-dvh flex flex-col justify-between">
      {/* seo/search result text */}
      <div className="hidden">Improve your mental math skills with MeMather! Follow tutorials, customize your practice, and battle against fellow Mathers around the globe!</div>

      <Navbar />

      <Section>
        <div className="flex gap-3 items-center">
          <SignedIn>
            <div className="pb-0.5">
              <UserButton
                appearance={{
                  elements: {
                    userButtonAvatarBox: {
                      width: 50,
                      height: 50,
                    },
                  },
                }}
              />
            </div>
          </SignedIn>
          <h1 className="pl-3.5 md:pl-1 text-2xl! min-[25rem]:text-3xl!">{welcomeMessage}</h1>
        </div>

        <HomePageClient nextLessonId={nextLessonId} />
      </Section>

      <Footer />
    </div>
  );
};

export default HomePage;
