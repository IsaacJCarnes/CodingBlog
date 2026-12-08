import { StrictMode } from "react";
import ReactDom from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.tsx";
import { AppProvider } from "./context/AppProvider.tsx";

const root = ReactDom.createRoot(document.getElementById("root")!);
root.render(
  <StrictMode>
    <AppProvider>
      <BrowserRouter basename="/CodingBlog">
        <App />
      </BrowserRouter>
    </AppProvider>
  </StrictMode>,
);
