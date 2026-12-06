import { generateProblems } from '@/utils/generateProblems';
import ExercisePageClient from './PracticePage.client';
import { Operator } from '@/core/operator';
import { ExerciseParam } from './params';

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
