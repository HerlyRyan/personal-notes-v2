import { FiHome, FiArchive, FiPlusSquare, FiLogOut } from "react-icons/fi";
import { Link } from "react-router-dom";
import ThemeChange from "./button/ThemeChange";
import LocaleChange from "./button/LocaleChange";
import React from "react";
import { LocaleContext } from "../contexts/LocaleContext";

function NavBar(props) {
  const initial = props.name?.charAt(0).toUpperCase() || "?";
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
          <li className="text-3xl text-white">
            <Link to="/" title="Beranda">
              <FiHome />
            </Link>
          </li>
          <li className="text-3xl text-white">
            <Link to={"/add"} title="Tambah">
              <FiPlusSquare />
            </Link>
          </li>
          <li className="text-3xl text-white">
            <Link to={"/archive"} title="Arsip">
              <FiArchive />
            </Link>
          </li>
          <li className="text-3xl text-white flex items-center gap-2">
            {/* Avatar bulat */}
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-lg font-semibold switch-text">
              {initial}
            </div>
            <button onClick={props.logout}>
              <FiLogOut />
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default NavBar;
