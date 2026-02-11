// check if a given answer matches the correct one, with a certain margin (10^-3)
export function isCorrectAnswer(givenAnswer: number | null, correctAnswer: number | null): boolean {
    if (givenAnswer === null || correctAnswer === null) return false;

    const answerMargin = 0.001;

    const answerDifference = Math.abs(correctAnswer - givenAnswer)
    const isCorrect = answerDifference <= answerMargin;

    return isCorrect;
}
