// Arrays, loops, and array methods

const scores: number[] = [75, 88, 92, 64];

for (const score of scores) {
  console.log("Score:", score);
}

const passedScores = scores.filter((score) => score >= 70);
const doubledScores = scores.map((score) => score * 2);
const totalScore = scores.reduce((total, score) => total + score, 0);

console.log("Passed:", passedScores);
console.log("Doubled:", doubledScores);
console.log("Total:", totalScore);

export {};
