export enum Operator {
    ADD = 'a',
    SUB = 'b',
    MUL = 'c',
    DIV = 'd',
    SQU = 'e',
    CUB = 'f',
};

export const ALL_OPERATORS = Object.values(Operator) as Operator[];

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
