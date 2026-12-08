import axios from "axios";
import { useState, createContext, useEffect, type ReactNode } from "react";
import { type Category, type Document } from "../types";

export const API_URL = import.meta.env.VITE_API_URL;
export const CategoriesContext = createContext<{
  categories: Category[];
  saveCategory: (values: Omit<Category, "_id">, id?: string) => Promise<void>;
} | null>(null);
export const DocumentsContext = createContext<{
  documents: Document[];
  saveDocument: (values: Omit<Document, "_id">, id?: string) => Promise<void>;
} | null>(null);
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

// Creates the item, or updates it when an id is given
async function saveItem<T>(path: string, values: Omit<T, "_id">, id?: string) {
  const response = id
    ? await axios.put<T | null>(`${API_URL}/${path}/${id}`, values)
    : await axios.post<T | null>(`${API_URL}/${path}`, values);
  // The API responds with null when the id no longer exists
  if (!response.data) throw new Error(`${path} not found`);
  return response.data;
}

function addOrReplace<T extends { _id: string }>(items: T[], saved: T) {
  return items.some((item) => item._id === saved._id)
    ? items.map((item) => (item._id === saved._id ? saved : item))
    : [...items, saved];
}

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

  const saveCategory = async (values: Omit<Category, "_id">, id?: string) => {
    const saved = await saveItem<Category>("category", values, id);
    setCategories((current) => addOrReplace(current, saved));
  };

  const saveDocument = async (values: Omit<Document, "_id">, id?: string) => {
    const saved = await saveItem<Document>("document", values, id);
    setDocuments((current) => addOrReplace(current, saved));
  };

  const register = async (
    username: string,
    email: string,
    password: string,
  ) => {
    try {
      const response = await axios.post(`${API_URL}/register`, {
        username,
        email,
        password,
      });
      setUser(response.data.user ?? response.data);
    } catch (err: any) {
      console.log(err.message);
      throw err;
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const response = await axios.post(`${API_URL}/login`, {
        email,
        password,
      });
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
      <DocumentsContext.Provider value={{ documents, saveDocument }}>
        <CategoriesContext.Provider value={{ categories, saveCategory }}>
          {children}
        </CategoriesContext.Provider>
      </DocumentsContext.Provider>
    </AuthContext.Provider>
  );
}
