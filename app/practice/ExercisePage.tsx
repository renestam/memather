import ExercisePageClient from './ExercisePage.client';
import { ExerciseParam, Operator } from './params';

export interface Problem {
  expression: string;
  answer: number;
}

const generateProblems = (
  operator: Operator, 
  min: number, 
  max: number, 
  count: number
): Problem[]  => {
  const getNumber = () => Math.round(Math.random() * (max-min)) + min;

  const problems = [];
  for (let i = 0; i < count; i++) {
    const a = getNumber();
    const b = getNumber();

    let expression;
    let answer;

    switch (operator) {
      case Operator.ADD:
        expression = `${a}+${b}`;
        answer = a + b;
        break;
      case Operator.SUB:
        expression = `${a}-${b}`;
        answer = a - b;
        break;
      case Operator.MUL:
        expression = `${a}×${b}`;
        answer = a*b;
        break;
      case Operator.DIV:
        expression = `${a}÷${b}`;
        answer = a/b;
        break;
      case Operator.SQU:
        expression = `${a}²`;
        answer = a*a;
        break;
    }

    problems.push({ expression, answer });
  }
  
  return problems;
}

const ExercisePage = ({ params }: { params: Record<string, string | string[] | undefined> | undefined }) => {
  let operator = params?.[ExerciseParam.OPERATOR];
  if (!operator || !Object.values(Operator).some(v => v === operator)) {
    operator = Operator.ADD;
  }
  
  const min = Number(params?.[ExerciseParam.MIN]) || 5;
  const max = Number(params?.[ExerciseParam.MAX]) || 99;
  const count = Number(params?.[ExerciseParam.COUNT]) || 10;

  const problems = generateProblems(operator as Operator, min, max, count);

  return <ExercisePageClient problems={problems} />;
}

export default ExercisePage;
