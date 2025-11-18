import React from "react";
import { MdGTranslate } from "react-icons/md";
import { LocaleContext } from "../../contexts/LocaleContext";

function LocaleChange() {
  const { toggleLocaleChange } = React.useContext(LocaleContext);
  return (
    <button onClick={toggleLocaleChange}>
      <MdGTranslate />
    </button>
  );
}

export default LocaleChange;
