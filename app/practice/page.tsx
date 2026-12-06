import type { Metadata } from "next";
import { PageSearchParamsProps } from "@/core/types";

export const metadata: Metadata = {
  title: "Practice Mental Math",
  description: "Customize your mental math practice by choosing operators, number ranges, and problem counts, and track your progress on MeMather.",
  alternates: {
    canonical: "/practice",
  },
};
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
