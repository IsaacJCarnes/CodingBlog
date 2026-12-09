import axios from "axios";
import { useCallback, useState, useEffect, type ReactNode } from "react";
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
    ? await axios.put<T>(`${API_URL}/${path}/${id}`, values)
    : await axios.post<T>(`${API_URL}/${path}`, values);
  return response.data;
}

function addOrReplace<T extends { _id: string }>(items: T[], saved: T) {
  return items.some((item) => item._id === saved._id)
    ? items.map((item) => (item._id === saved._id ? saved : item))
    : [...items, saved];
}

function getTokenExpiry(token: string) {
  try {
    const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(payload)).exp * 1000;
  } catch {
    return 0;
  }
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
    const options = { signal: controller.signal };

    Promise.all([
      axios.get<Category[]>(`${API_URL}/category`, options),
      axios.get<Document[]>(`${API_URL}/document`, options),
    ])
      .then(([foundCategories, foundDocuments]) => {
        setCategories(foundCategories.data);
        setDocuments(foundDocuments.data);
      })
      .catch((err) => {
        if (!axios.isCancel(err)) console.error(err.message);
      });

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

  const logout = useCallback(
    () => setStorageItems({ user: undefined, token: undefined }),
    [setStorageItems],
  );

  // Sends the saved login token with every request, and logs out when it expires
  useEffect(() => {
    if (!token) {
      delete axios.defaults.headers.common.Authorization;
      return;
    }
    const timeLeft = getTokenExpiry(token) - Date.now();
    if (timeLeft <= 0) {
      logout();
      return;
    }
    axios.defaults.headers.common.Authorization = `Bearer ${token}`;
    const timer = setTimeout(logout, timeLeft);
    return () => clearTimeout(timer);
  }, [token, logout]);

  // Logs out if the server ever rejects the token
  useEffect(() => {
    const interceptor = axios.interceptors.response.use(undefined, (err) => {
      if (err.response?.status === 401) logout();
      return Promise.reject(err);
    });
    return () => axios.interceptors.response.eject(interceptor);
  }, [logout]);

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
