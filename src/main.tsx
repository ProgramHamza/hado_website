import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { CeoPage } from "./components/CeoPage";
import { LangProvider } from "./i18n";
import "./index.css";

const root = document.getElementById("root");
if (!root) throw new Error("Missing #root element");

// /ceo is an unlisted profile page; everything else is the main site.
const isCeoPage = /^\/ceo\/?$/.test(window.location.pathname);

createRoot(root).render(
  <StrictMode>
    <LangProvider>{isCeoPage ? <CeoPage /> : <App />}</LangProvider>
  </StrictMode>,
);
