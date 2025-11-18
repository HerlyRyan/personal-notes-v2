import { Link } from "react-router-dom";
import ThemeChange from "./button/ThemeChange";
import { LocaleContext } from "../contexts/LocaleContext";
import React from "react";
import LocaleChange from "./button/LocaleChange";

function GuestNavBar() {
  const { locale } = React.useContext(LocaleContext);
  return (
    <div className="max-w-full flex flex-col items-center justify-between gap-3 md:flex-row p-8 switch-bg">
      <header className="text-2xl text-white">
        <Link to="/">{locale === "id" ? "Aplikasi Catatan" : "Notes App"}</Link>
      </header>
      <nav>
        <ul className="flex flex-row gap-4 items-center">
          <li className="text-3xl text-white flex items-center">
            <ThemeChange />
          </li>
          <li className="text-3xl text-white flex items-center">
            <LocaleChange />
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default GuestNavBar;
