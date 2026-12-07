import { useContext } from "react";
import { Route, Routes } from "react-router-dom";
import "./App.css";

import DocumentTree from "./components/DocumentTree/DocumentTree";
import { DocumentsContext, CategoriesContext } from "./context/AppProvider";
import Header from "./components/Header/Header";
import DocumentView from "./pages/DocumentView";

function App() {
  const categoriesContext = useContext(CategoriesContext);
  const categories = categoriesContext?.categories ?? [];
  const documentsContext = useContext(DocumentsContext);
  const documents = documentsContext?.documents ?? [];

  return (
    <>
      <aside>
        <DocumentTree categories={categories} documents={documents} />
      </aside>
      <div>
        <Header />
        <Routes>
          <Route path="/d/:documentId" element={<DocumentView />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
