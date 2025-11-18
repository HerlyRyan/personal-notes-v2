import React from "react";
import { Link } from "react-router-dom";
import { LocaleContext } from "../contexts/LocaleContext";

function NotFound() {
  const { locale } = React.useContext(LocaleContext);
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center">
      <h1 className="text-5xl font-bold text-gray-700 mb-4">404</h1>
      <p className="text-gray-700 mb-6">
        {locale === "id" ? "Halaman yang kamu cari tidak ditemukan." : "The Page you're search is not found."}
      </p>
      <Link to="/" className="px-4 py-2 text-white transition switch-bg">
        {locale === "id" ? "Kembali ke Beranda" : "Back to Home"}
      </Link>
    </div>
  );
}

export default NotFound;
