import { PageSearchParamsProps } from "@/core/types";
import CustomizePage from "./CustomizePage.client"
import ExercisePage from "./PracticePage"

export enum ExerciseParam {
    OPERATOR = 'a',
    MIN = 'b',
    MAX = 'c',
    COUNT = 'd',
};

const PracticePage = async ({ searchParams }: PageSearchParamsProps) => {
  const params = await searchParams;

  const meaningfulParams = Object.values(ExerciseParam);
  const hasParams = meaningfulParams.some(key => params?.[key] !== undefined)

  if (!hasParams) return <CustomizePage />
  return <ExercisePage params={params} />
}

export default PracticePage;
