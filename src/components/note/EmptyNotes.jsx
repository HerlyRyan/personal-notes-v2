import React from "react";
import { LocaleContext } from "../../contexts/LocaleContext";

function EmptyNotes(props) {
  const { locale } = React.useContext(LocaleContext);

  return (
    <p className="p-10 text-center">
      {locale === "id" ? "Tidak ada data untuk " : "Empty data for "}
      <b className="switch-text">{props.name}</b>
    </p>
  );
}

export default EmptyNotes;
