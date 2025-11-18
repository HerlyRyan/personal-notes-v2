import React from "react";
import {LocaleContext} from "../contexts/LocaleContext";

function Loading() {
  const { locale } = React.useContext(LocaleContext);
  return (
    <div className="max-w-full min-h-screen flex items-center justify-center">
      <p className="text-xl">{locale === "id" ? "Memuat..." : "Loading..."}.</p>
    </div>
  );
}

export default Loading;
