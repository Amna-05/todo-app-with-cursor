export type User = {
  id: string;
  username: string;
  email: string;
  passwordHash: string;
  createdAt: string;
  updatedAt: string;
};

export type Priority = "low" | "medium" | "high";

export type Category = string; // User-defined categories

export type Tag = "Urgent" | "Important" | "Normal";

export type Todo = {
  id: string;
  userId: string;
  title: string;
  description?: string;
  category: Category;
  tags: Tag[];
  priority: Priority;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
};


