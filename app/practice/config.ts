export interface Problem {
  expression: string;
  answer: number;
}

export enum ExerciseParam {
    OPERATOR = 'a',
    MIN = 'b',
    MAX = 'c',
    COUNT = 'd',
};

export enum Operator {
    ADD = 'a',
    SUB = 'b',
    MUL = 'c',
    DIV = 'd',
    SQU = 'e',
    CUB = 'f',
};

export const symbols = {
  [Operator.ADD]: '+',
  [Operator.SUB]: '−',
  [Operator.MUL]: '×',
  [Operator.DIV]: '÷',
  [Operator.SQU]: '²',
  [Operator.CUB]: '³',
};

export const operatorLabels = {
    [Operator.ADD]: '+',
    [Operator.SUB]: '−',
    [Operator.MUL]: '×',
    [Operator.DIV]: '÷',
    [Operator.SQU]: 'x²',
    [Operator.CUB]: 'x³',
};
