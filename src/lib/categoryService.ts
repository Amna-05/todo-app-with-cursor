import type { Category } from "./types";

// API abstraction layer - ready for FastAPI integration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "";

// Local storage keys
const getCategoriesKey = (userId: string) => `todo_categories_${userId}`;

// Default categories for new users
const DEFAULT_CATEGORIES: Category[] = ["Personal", "Health", "Studies", "Job", "Other"];

// Local storage implementation (will be replaced with API calls)
export const categoryService = {
  // Get user's categories
  getCategories(userId: string): Category[] {
    if (typeof window === "undefined") return DEFAULT_CATEGORIES;
    const key = getCategoriesKey(userId);
    const stored = window.localStorage.getItem(key);
    if (!stored) {
      // Initialize with defaults
      this.setCategories(userId, DEFAULT_CATEGORIES);
      return DEFAULT_CATEGORIES;
    }
    try {
      return JSON.parse(stored) as Category[];
    } catch {
      return DEFAULT_CATEGORIES;
    }
  },

  // Set user's categories
  setCategories(userId: string, categories: Category[]): void {
    if (typeof window === "undefined") return;
    const key = getCategoriesKey(userId);
    window.localStorage.setItem(key, JSON.stringify(categories));
  },

  // Add a new category
  addCategory(userId: string, category: Category): void {
    const categories = this.getCategories(userId);
    if (!categories.includes(category)) {
      this.setCategories(userId, [...categories, category]);
    }
  },

  // Update a category (rename)
  updateCategory(userId: string, oldCategory: Category, newCategory: Category): void {
    const categories = this.getCategories(userId);
    const index = categories.indexOf(oldCategory);
    if (index !== -1 && !categories.includes(newCategory)) {
      const updated = [...categories];
      updated[index] = newCategory;
      this.setCategories(userId, updated);
    }
  },

  // Delete a category
  deleteCategory(userId: string, category: Category): void {
    const categories = this.getCategories(userId);
    this.setCategories(userId, categories.filter((c) => c !== category));
  },
};

// Future FastAPI integration (commented out for now)
/*
export const categoryApiService = {
  async getCategories(userId: string): Promise<Category[]> {
    const response = await fetch(`${API_BASE_URL}/api/users/${userId}/categories`, {
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    if (!response.ok) throw new Error("Failed to fetch categories");
    return response.json();
  },

  async addCategory(userId: string, category: Category): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/api/users/${userId}/categories`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`,
      },
      body: JSON.stringify({ name: category }),
    });
    if (!response.ok) throw new Error("Failed to add category");
  },

  async updateCategory(
    userId: string,
    oldCategory: Category,
    newCategory: Category
  ): Promise<void> {
    const response = await fetch(
      `${API_BASE_URL}/api/users/${userId}/categories/${encodeURIComponent(oldCategory)}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify({ name: newCategory }),
      }
    );
    if (!response.ok) throw new Error("Failed to update category");
  },

  async deleteCategory(userId: string, category: Category): Promise<void> {
    const response = await fetch(
      `${API_BASE_URL}/api/users/${userId}/categories/${encodeURIComponent(category)}`,
      {
        method: "DELETE",
        headers: { Authorization: `Bearer ${getToken()}` },
      }
    );
    if (!response.ok) throw new Error("Failed to delete category");
  },
};
*/

