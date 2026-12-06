'use client';

import { useRouter } from 'next/navigation';
import { generateRandomPractice } from '@/lib/randomPractice';
import { ExerciseParam } from './practice/params';

const NotFoundClient = () => {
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
    <button
      onClick={startRandomPractice}
      className="btn btn-primary"
    >
      Click Me!
    </button>
  );
}

export default NotFoundClient;
