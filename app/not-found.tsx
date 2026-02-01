'use client';

import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import Section from '@/components/Section';
import { generateRandomPractice } from '@/lib/randomPractice';
import { useRouter } from 'next/navigation';
import { ExerciseParam } from './practice/config';
 
const NotFoundPage = () => {
  const router = useRouter();

  const startRandomPractice = () => {
    const random = generateRandomPractice();

    const params = new URLSearchParams({
      [ExerciseParam.OPERATOR]: random.operator,
      [ExerciseParam.MIN]: random.min,
      [ExerciseParam.MAX]: random.max,
      [ExerciseParam.COUNT]: random.count,
    });

    router.push(`/practice?${params.toString()}`);
  };

  return (
    <div className="min-h-dvh flex flex-col justify-between">
      <Navbar />

      <Section className="px-5 sm:px-10">
        <h1 className="text-6xl font-bold">404!😓</h1>
        <p className="text-2xl font-semibold pb-5">We couldn't find this page – that's too bad! Try using the links above to navigate elsewhere. You could also click the secret button below...</p>
        <button 
          onClick={startRandomPractice}
          className="btn btn-primary"
        >
            Click Me!
        </button>
      </Section>

      <Footer />
    </div>
  );
};

export default NotFoundPage;
