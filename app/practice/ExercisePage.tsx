import ExercisePageClient from './ExercisePage.client';
import { ExerciseParam, Operator, symbols } from './config';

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

    let expression = `${a}${symbols[operator]}${b}`;
    let answer;

    switch (operator) {
      case Operator.SUB:
        answer = a-b;
        break;
      case Operator.MUL:
        answer = a*b;
        break;
      case Operator.DIV:
        answer = a/b;
        break;
      case Operator.SQU:
        expression = `${a}${symbols[operator]}`;
        answer = a*a;
        break;
      case Operator.CUB:
        expression = `${a}${symbols[operator]}`;
        answer = a*a*a;
        break;
      default:
        answer = a + b;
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
  const count = Number(params?.[ExerciseParam.COUNT]) || 15;

  const problems = generateProblems(operator as Operator, min, max, count);

  return <ExercisePageClient problems={problems} />;
}

export default ExercisePage;
