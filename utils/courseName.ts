import { operatorLabels, Operator } from "@/core/operator";
import { CourseCategory } from "@/core/types";

export const getCourseName = (
    cat: CourseCategory | null,
    fullName?: boolean,
): string => {
    switch (cat) {
      case 'add':
        return fullName ? 'Addition' : operatorLabels[Operator.ADD];
      case 'mul':
        return fullName ? 'Multiplication' : operatorLabels[Operator.MUL];
      case 'squ':
        return fullName ? 'Squares' : operatorLabels[Operator.SQU];
      default: 
        return 'Unknown';
    }
};
