import { createContext } from "react";
import { type Category } from "../types";
const CategoriesContext = createContext<{
  categories: Category[];
  saveCategory: (values: Omit<Category, "_id">, id?: string) => Promise<void>;
} | null>(null);

export default CategoriesContext;