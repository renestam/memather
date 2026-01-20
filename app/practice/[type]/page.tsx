import PracticePage from './PracticePage';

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

export default function Page() {
  const problems = generateProblems(11);
  return <PracticePage problems={problems} />;
}
