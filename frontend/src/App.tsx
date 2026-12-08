import { Route, Routes } from "react-router-dom";
import "./App.css";

import DocumentTree from "./components/DocumentTree/DocumentTree";
import { useDocuments } from "./context/DocumentsContext";
import { useCategories } from "./context/CategoriesContext";
import Header from "./components/Header/Header";
import DocumentView from "./pages/DocumentView";
import AdminEditor from "./pages/AdminEditor";
import CategoryView from "./pages/CategoryView";
import FavoritesView from "./pages/FavoritesView";

import AuthRoute from "./components/AuthRoute";
import ThemeToggle from "./components/ThemeToggle";
import HomePage from "./pages/HomePage";

function App() {
  const { categories } = useCategories();
  const { documents } = useDocuments();

  return (
    <>
      <aside>
        <ThemeToggle />
        <DocumentTree categories={categories} documents={documents} />
      </aside>
      <div>
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/d/:documentId" element={<DocumentView />} />
          <Route path="/c/:categoryId" element={<CategoryView />} />
          <Route element={<AuthRoute navPath="/login" />}>
            <Route path="/favorites" element={<FavoritesView />} />
          </Route>
          <Route element={<AuthRoute needsAdmin={true} />}>
            <Route path="/admin" element={<AdminEditor />} />
          </Route>
        </Routes>
      </div>
    </>
  );
}

export default App;
