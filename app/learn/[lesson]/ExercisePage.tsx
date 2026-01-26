import { Problem } from "@/app/practice/ExercisePage";
import ExercisePageClient from "@/app/practice/ExercisePage.client";

const LessonExercisePage = () => {
    const problems: Problem[] = [];

    return <ExercisePageClient problems={problems} />;
}

export default LessonExercisePage;
