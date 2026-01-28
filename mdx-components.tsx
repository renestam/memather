import ExplanationStep from "@/app/learn/ExplanationStep";
import ConceptStep from "./app/learn/[lessonId]/ConceptStep";

export function useMDXComponents() {
  return {
    ExplanationStep,
    ConceptStep,
  };
}
