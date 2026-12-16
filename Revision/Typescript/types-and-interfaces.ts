// Types and interfaces

type UserRole = "student" | "teacher";

interface User {
  name: string;
  age: number;
  role: UserRole;
  email?: string;
}

const user: User = {
  name: "Roopesh",
  age: 20,
  role: "student",
};

function printUser(user: User): void {
  console.log(`${user.name} is a ${user.role}.`);
  if (user.email) {
    console.log(`Email: ${user.email}`);
  }
}

printUser(user);

export {};
