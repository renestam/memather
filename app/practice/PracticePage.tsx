import { ExerciseParam, Operator, symbols } from './config';
import { Problem } from '@/types';
import ExercisePageClient from './PracticePage.client';

const generateProblems = (
  operator: Operator, 
  min: number, 
  max: number, 
  count: number
): Problem[]  => {
  const decimals = 0;
  const getNumber = () => 
    Math.round((Math.random() * (max - min) + Number.EPSILON) * (10 ** decimals)) / (10 ** decimals) + min;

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
        expression = `${a*b+Number.EPSILON}${symbols[operator]}${b}`;
        answer = a;
        break;
      case Operator.SQU:
        expression = `${a}${symbols[operator]}`;
        answer = a**2;
        break;
      case Operator.CUB:
        expression = `${a}${symbols[operator]}`;
        answer = a**3;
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
  
  const min = Number(params?.[ExerciseParam.MIN]) ?? 5;
  const max = Number(params?.[ExerciseParam.MAX]) ?? 40;
  const count = Math.min(50, Number(params?.[ExerciseParam.COUNT]) || 12); // max count is 50

  const problems = generateProblems(operator as Operator, min, max, count);

  return <ExercisePageClient problems={problems} />;
}

export default ExercisePage;
