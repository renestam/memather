import CustomizePage from "./CustomizePage"
import ExercisePage from "./ExercisePage"
import { ExerciseParam } from "./params";

type PageProps = {
  searchParams?: Record<string, string | string[] | undefined> | Promise<Record<string, string | string[] | undefined>>
}

export default async function PracticePage({ searchParams }: PageProps) {
  const params = await searchParams;

  const meaningfulParams = Object.values(ExerciseParam);
  const hasParams = meaningfulParams.some(key => params?.[key] !== undefined)

  if (!hasParams) return <CustomizePage />
  return <ExercisePage />
}
