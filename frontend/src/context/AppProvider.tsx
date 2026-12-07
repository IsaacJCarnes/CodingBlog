import axios from "axios";
import { useState, createContext, useEffect, type ReactNode } from "react";
import { type Category, type Document } from "../types";

export const API_URL = import.meta.env.VITE_API_URL;
export const CategoriesContext = createContext<{
  categories: Category[];
} | null>(null);
export const DocumentsContext = createContext<{ documents: Document[] } | null>(
  null,
);
export const AuthContext = createContext<{
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
} | null>(null);

export function AppProvider({ children }: { children?: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [documents, setDocuments] = useState<Document[]>([]);

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      try {
        const foundCategories = await axios.get(`${API_URL}/category`, {
          signal: controller.signal,
        });
        const foundDocuments = await axios.get(`${API_URL}/document`, {
          signal: controller.signal,
        });
        if (foundCategories.data && foundDocuments.data) {
          setCategories(foundCategories.data);
          setDocuments(foundDocuments.data);
        }
      } catch (err: any) {
        if (err.name !== "CanceledError") {
          console.log(err.message);
        }
      }
    };

    fetchData();

    return () => controller.abort();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        login: () => setIsAuthenticated(true),
        logout: () => setIsAuthenticated(false),
      }}
    >
      <DocumentsContext.Provider value={{ documents }}>
        <CategoriesContext.Provider value={{ categories }}>
          {children}
        </CategoriesContext.Provider>
      </DocumentsContext.Provider>
    </AuthContext.Provider>
  );
}
