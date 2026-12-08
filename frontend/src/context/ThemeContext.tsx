import { createContext } from "react";
import { type Theme } from "../types";
import useRequiredContext from "../hooks/useRequiredContext";

const ThemeContext = createContext<{
  theme: Theme;
  setTheme: (newTheme: Theme) => void;
} | null>(null);

export const useTheme = () => useRequiredContext(ThemeContext);

export default ThemeContext;
