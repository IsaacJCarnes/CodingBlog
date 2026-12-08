import { useContext, useEffect } from "react";
import ThemeContext from "../../context/ThemeContext";
function ThemeToggle() {
  const { theme, toggleTheme, setTheme } = useContext(ThemeContext);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      className="themeBtn btn btn-secondary"
      aria-label={`Switch to ${nextTheme} theme`}
      onClick={() => setTheme(nextTheme)}
    >
      &#9680;
    </button>
  );
}

export default ThemeToggle;
