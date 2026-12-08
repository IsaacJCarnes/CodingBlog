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
  isAdmin: boolean;
  register: (
    username: string,
    email: string,
    password: string,
  ) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
} | null>(null);

export function AppProvider({ children }: { children?: ReactNode }) {
  const [user, setUser] = useState({});
  const isAuthenticated = Object.keys(user).length !== 0;
  const isAdmin =
    isAuthenticated && "isAdmin" in user && user.isAdmin ? true : false;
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

  const register = async (username: string, email: string, password: string) => {
    try {
      const response = await axios.post(
        `${API_URL}/register`,
        { username, email, password },
      );
      setUser(response.data.user ?? response.data);
    } catch (err: any) {
      console.log(err.message);
      throw err;
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const response = await axios.post(
        `${API_URL}/login`,
        { email, password },
      );
      setUser(response.data.user ?? response.data);
    } catch (err: any) {
      console.log(err.message);
      throw err;
    }
  };

  const logout = async () => {
    try {
      setUser({});
    } catch (err: any) {
      console.log(err.message);
      throw err;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        isAdmin,
        register,
        login,
        logout,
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
