// Basic TypeScript revision

let studentName: string = "Roopesh Kumar";
let age: number = 20;
let isLearning: boolean = true;

let subjects: string[] = ["HTML", "CSS", "TypeScript"];

function greet(name: string): string {
  return `Hello, ${name}!`;
}

const student = {
  name: studentName,
  age: age,
  isLearning: isLearning,
};

console.log(greet(student.name));
console.log("Subjects:", subjects);
console.log("Student:", student);
