import { User } from "./types";

const USERS_KEY = "todo_users";

function getAllUsers(): User[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(USERS_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as User[];
  } catch {
    return [];
  }
}

function saveAllUsers(users: User[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function simpleHash(password: string): string {
  // Lightweight, non-cryptographic hash for demo purposes only – do NOT use in production.
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const chr = password.charCodeAt(i);
    hash = (hash << 5) - hash + chr;
    hash |= 0; // Convert to 32bit integer
  }
  return hash.toString(16);
}

export function findUserByEmail(email: string): User | undefined {
  return getAllUsers().find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export function createUser(username: string, email: string, password: string): User {
  const users = getAllUsers();
  if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
    throw new Error("Email already in use");
  }
  const now = new Date().toISOString();
  const user: User = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    username,
    email,
    passwordHash: simpleHash(password),
    createdAt: now,
    updatedAt: now,
  };
  users.push(user);
  saveAllUsers(users);
  return user;
}


