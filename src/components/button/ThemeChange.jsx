import React from "react";
import { FiSun, FiMoon } from "react-icons/fi";
import { ThemeContext } from "../../contexts/ThemeContext";

function ThemeChange() {
  const { theme, toggleThemeChange } = React.useContext(ThemeContext);

  return (
    <button onClick={toggleThemeChange}>
      {theme === "light" ? <FiMoon /> : <FiSun />}
    </button>
  );
}

export default ThemeChange;
