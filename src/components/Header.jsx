import React from "react";
import { Sun, Moon } from "lucide-react";

export default function Header({ theme, toggleTheme }) {
  return (
    <header className="header">
      <h1>TODO</h1>
      <button
        onClick={toggleTheme}
        className="theme-toggle"
        aria-label="Toggle Theme"
      >
        {theme === "dark" ? (
          <Sun color="#fff" size={26} />
        ) : (
          <Moon color="#fff" size={26} />
        )}
      </button>
    </header>
  );
}
