import axios from "axios";
import { useState, useEffect, type ReactNode } from "react";
import { type Category, type Document, type Theme } from "../types";
import useLocalStorage from "../hooks/useLocalStorage";

import AuthContext from "./AuthContext";
import DocumentsContext from "./DocumentsContext";
import CategoriesContext from "./CategoriesContext";
import ThemeContext from "./ThemeContext";

export const API_URL = import.meta.env.VITE_API_URL;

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

const systemTheme: Theme = window.matchMedia("(prefers-color-scheme: dark)")
  .matches
  ? "dark"
  : "light";

export function AppProvider({ children }: { children?: ReactNode }) {
  const { storageData, setStorageItem, setStorageItems } = useLocalStorage();
  const { user, token } = storageData;
  const theme: Theme = storageData.theme ?? systemTheme;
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

  // Sends the saved login token with every request
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common.Authorization = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common.Authorization;
    }
  }, [token]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // Logs in through the given route and saves the user and token
  const authenticate = async (path: string, values: object) => {
    const response = await axios.post(`${API_URL}/${path}`, values);
    setStorageItems({ user: response.data.user, token: response.data.token });
  };

  const register = (username: string, email: string, password: string) =>
    authenticate("register", { username, email, password });

  const login = (email: string, password: string) =>
    authenticate("login", { email, password });

  const logout = () => setStorageItems({ user: undefined, token: undefined });

  // Ids of the logged in user's favorite documents
  const favorites: string[] = user?.favorites ?? [];

  const toggleFavorite = async (documentId: string) => {
    const url = `${API_URL}/favorites/${documentId}`;
    const response = favorites.includes(documentId)
      ? await axios.delete<string[]>(url)
      : await axios.put<string[]>(url);
    setStorageItem("user", { ...user, favorites: response.data });
  };

  const setTheme = (newTheme: Theme) => setStorageItem("theme", newTheme);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: Boolean(token),
        isAdmin: Boolean(token && user?.isAdmin),
        register,
        login,
        logout,
        favorites,
        toggleFavorite,
      }}
    >
      <DocumentsContext.Provider value={{ documents, saveDocument }}>
        <CategoriesContext.Provider value={{ categories, saveCategory }}>
          <ThemeContext.Provider value={{ theme, setTheme }}>
            {children}
          </ThemeContext.Provider>
        </CategoriesContext.Provider>
      </DocumentsContext.Provider>
    </AuthContext.Provider>
  );
}
