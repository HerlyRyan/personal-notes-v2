import { LocaleProvider } from "../contexts/LocaleContext";
import { ThemeProvider } from "../contexts/ThemeContext";

function AppProvider(props) {
  return (
    <ThemeProvider>
      <LocaleProvider>{props.children}</LocaleProvider>
    </ThemeProvider>
  );
}

export default AppProvider;
