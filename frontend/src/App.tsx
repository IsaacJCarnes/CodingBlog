import { useContext } from "react";
import { Route, Routes } from "react-router-dom";
import "./App.css";

import DocumentTree from "./components/DocumentTree/DocumentTree";
import DocumentsContext from "./context/DocumentsContext";
import CategoriesContext from "./context/CategoriesContext";
import Header from "./components/Header/Header";
import DocumentView from "./pages/DocumentView";
import AdminEditor from "./pages/AdminEditor";

import AuthRoute from "./components/AuthRoute";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  const categoriesContext = useContext(CategoriesContext);
  const categories = categoriesContext?.categories ?? [];
  const documentsContext = useContext(DocumentsContext);
  const documents = documentsContext?.documents ?? [];

  return (
    <>
      <aside>
        <ThemeToggle />
        <DocumentTree categories={categories} documents={documents} />
      </aside>
      <div>
        <Header />
        <Routes>
          <Route path="/d/:documentId" element={<DocumentView />} />
          <Route element={<AuthRoute needsAdmin={true} navPath="/"/>}>
            <Route path="/admin" element={<AdminEditor />} />
          </Route>
        </Routes>
      </div>
    </>
  );
}

export default App;
