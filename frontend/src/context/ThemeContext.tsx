import { createContext } from "react";
import { type Theme } from "../types";
const ThemeContext = createContext<{
  theme: Theme;
  setTheme: (newTheme: Theme) => void;
} | null>(null);

export default ThemeContext;
