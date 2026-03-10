import { Operator, symbols } from "@/core/operator";
import { Problem } from "@/core/types";

export const generateProblems = (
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

    problems.push({ expression, answer: `${answer}` });
  }
  
  return problems;
}