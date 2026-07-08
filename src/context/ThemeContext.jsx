import {
  createContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export const ThemeContext =
  createContext(null);

const getInitialTheme = () => {
  const savedTheme =
    localStorage.getItem("theme");

  if (savedTheme) {
    return savedTheme;
  }

  const prefersDark =
    window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;

  return prefersDark
    ? "dark"
    : "light";
};

export const ThemeProvider = ({
  children,
}) => {
  const [theme, setTheme] =
    useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.remove(
      "light",
      "dark"
    );

    document.documentElement.classList.add(
      theme
    );

    localStorage.setItem(
      "theme",
      theme
    );
  }, [theme]);

  useEffect(() => {
    const mediaQuery =
      window.matchMedia(
        "(prefers-color-scheme: dark)"
      );

    const handleChange = (e) => {
      const savedTheme =
        localStorage.getItem("theme");

      if (!savedTheme) {
        setTheme(
          e.matches
            ? "dark"
            : "light"
        );
      }
    };

    mediaQuery.addEventListener(
      "change",
      handleChange
    );

    return () =>
      mediaQuery.removeEventListener(
        "change",
        handleChange
      );
  }, []);

  const toggleTheme = () => {
    setTheme((prev) =>
      prev === "dark"
        ? "light"
        : "dark"
    );
  };

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      toggleTheme,
      isDark:
        theme === "dark",
    }),
    [theme]
  );

  return (
    <ThemeContext.Provider
      value={value}
    >
      {children}
    </ThemeContext.Provider>
  );
};