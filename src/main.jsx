import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/style.css";
import NotesApp from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import AppProvider from "./providers/AppProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AppProvider>
        <NotesApp />
      </AppProvider>
    </BrowserRouter>
  </StrictMode>
);
