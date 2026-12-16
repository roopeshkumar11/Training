// A simple generic function

function getFirstItem<T>(items: T[]): T | undefined {
  return items[0];
}

const firstNumber = getFirstItem<number>([10, 20, 30]);
const firstName = getFirstItem(["Asha", "Ravi", "Mina"]);

console.log("First number:", firstNumber);
console.log("First name:", firstName);

export {};
