import ExplanationStep from "@/app/learn/ExplanationStep";
import ConceptStep from "./app/learn/[lesson]/ConceptStep";

export function useMDXComponents() {
  return {
    ExplanationStep,
    ConceptStep,
  };
}
