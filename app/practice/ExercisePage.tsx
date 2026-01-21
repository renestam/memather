import ExercisePageClient from './ExercisePage.client';

export interface Problem {
  expression: string;
  answer: number;
}

const generateProblems = (count: number): Problem[]  => {
  const getNumber = () => Math.round(Math.random() * 94) + 5;

  const problems = [];
  for (let i = 0; i < count; i++) {
    const a = getNumber();
    const b = getNumber();

    problems.push({ 
      expression: `${a}+${b}`, 
      answer: a + b,
    });
  }
  
  return problems;
}

const ExercisePage = () => {
  const problems = generateProblems(11);
  return <ExercisePageClient problems={problems} />;
}

export default ExercisePage;
