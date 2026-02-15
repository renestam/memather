import { Operator } from "@/core/operator";


export function generateRandomPractice() {
  const randomMin = Math.floor(Math.random() * 50) + 1;
  const randomMax = Math.floor(Math.random() * 50) + randomMin + 1;
  const randomOperator =
    Object.values(Operator)[
      Math.floor(Math.random() * Object.values(Operator).length)
    ];

  return {
    operator: randomOperator,
    min: randomMin.toString(),
    max: randomMax.toString(),
    count: "12",
  };
}
