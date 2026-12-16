// Functions, optional parameters, and default values

function calculateTotal(price: number, quantity: number = 1): number {
  return price * quantity;
}

function makeGreeting(name: string, title?: string): string {
  if (title) {
    return `Hello, ${title} ${name}!`;
  }
  return `Hello, ${name}!`;
}

const total = calculateTotal(150, 3);
const greeting = makeGreeting("Roopesh", "Mr.");

console.log("Total:", total);
console.log(greeting);

export {};
