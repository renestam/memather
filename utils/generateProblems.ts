import { ALL_OPERATORS, Operator, symbols } from "@/core/operator";
import { Problem } from "@/core/types";

// each operator has its own default min-max range
const DEFAULT_RANGES: Record<Operator, { min: number; max: number }> = {
  [Operator.ADD]: { min: 2, max: 100 },
  [Operator.SUB]: { min: 2, max: 100 },
  [Operator.MUL]: { min: 2, max: 15 },
  [Operator.DIV]: { min: 2, max: 12 },
  [Operator.SQU]: { min: 2, max: 25 },
  [Operator.CUB]: { min: 2, max: 10 },
};

export const generateProblems = (
  passedOperator: Operator | null,
  passedMin: number | null,
  passedMax: number | null,
  count: number
): Problem[] => {
  const decimals = 0;
  const problems: Problem[] = [];

  for (let i = 0; i < count; i++) {
    // choose operator: use passed one or pick random
    const currentOp = passedOperator ?? ALL_OPERATORS[Math.floor(Math.random() * ALL_OPERATORS.length)];

    // resolve min/max: use passed values or operator defaults
    const min = passedMin ?? DEFAULT_RANGES[currentOp].min;
    const max = passedMax ?? DEFAULT_RANGES[currentOp].max;

    const getNumber = () =>
      Math.round((Math.random() * (max - min) + Number.EPSILON) * 10 ** decimals) / 10 ** decimals + min;

    const a = getNumber();
    const b = getNumber();

    let expression = `${a}${symbols[currentOp]}${b}`;
    let answer: number;

    switch (currentOp) {
      case Operator.SUB:
        answer = a - b;
        break;
      case Operator.MUL:
        answer = a * b;
        break;
      case Operator.DIV:
        expression = `${a * b}${symbols[currentOp]}${b}`;
        answer = a;
        break;
      case Operator.SQU:
        expression = `${a}${symbols[currentOp]}`;
        answer = a ** 2;
        break;
      case Operator.CUB:
        expression = `${a}${symbols[currentOp]}`;
        answer = a ** 3;
        break;
      case Operator.ADD:
      default:
        expression = `${a}${symbols[currentOp] || '+'}${b}`;
        answer = a + b;
    }

    problems.push({ expression, answer: `${answer}` });
  }

  return problems;
};
