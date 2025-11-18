import React from "react";
import { LocaleContext } from "../contexts/LocaleContext";

function SearchBar(props) {
  const {locale} = React.useContext(LocaleContext)
  return (
    <div className="flex justify-center">
      <input
        type="text"
        placeholder={locale === "id" ? "Cari catatan berdasarkan judul..." : "Search notes based on title..."}
        className="w-full border p-3 switch-border"
        value={props.search}
        onChange={(event) => props.onChangeSearchHandler(event.target.value)}
      />
    </div>
  );
}

export default SearchBar;
