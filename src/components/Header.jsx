import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function Header() {
  const { dark, toggleTheme } = useContext(ThemeContext);

  return (
    <header className="header">
      <h1>Rick & Morty App</h1>
      <button onClick={toggleTheme}>
        {dark ? "Modo Claro" : "Modo Oscuro"}
      </button>
    </header>
  );
}