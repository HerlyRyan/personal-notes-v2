import React from "react";

const LocaleContext = React.createContext();

function LocaleProvider({ children }) {
  const [locale, setLocale] = React.useState(
    localStorage.getItem("locale") || "id"
  );

  React.useEffect(() => {
    if (locale) {
      localStorage.setItem("locale", locale);
    }
  }, [locale]);

  function toggleLocaleChange() {
    setLocale((prevLocale) => {
      return prevLocale == "id" ? "en" : "id";
    });
  }

  const value = {
    locale,
    toggleLocaleChange,
  };

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export { LocaleContext, LocaleProvider };
