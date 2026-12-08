import { createContext } from "react";
import { type Category } from "../types";
import useRequiredContext from "../hooks/useRequiredContext";

const CategoriesContext = createContext<{
  categories: Category[];
  saveCategory: (values: Omit<Category, "_id">, id?: string) => Promise<void>;
} | null>(null);

export const useCategories = () => useRequiredContext(CategoriesContext);

export default CategoriesContext;
