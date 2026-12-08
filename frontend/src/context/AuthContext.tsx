import { createContext } from "react";
import useRequiredContext from "../hooks/useRequiredContext";

const AuthContext = createContext<{
  isAuthenticated: boolean;
  isAdmin: boolean;
  register: (
    username: string,
    email: string,
    password: string,
  ) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  favorites: string[];
  toggleFavorite: (documentId: string) => Promise<void>;
} | null>(null);

export const useAuth = () => useRequiredContext(AuthContext);

export default AuthContext;
