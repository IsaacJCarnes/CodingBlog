import { useState } from "react";
import { Route, Routes, Navigate } from "react-router-dom";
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
  // Only used for small screens, where the sidebar is a drawer
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <>
      <aside
        id="sidebar"
        className={`sidebar${isSidebarOpen ? " is-open" : ""}`}
        // Following a link or pressing Escape closes the drawer
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) closeSidebar();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") closeSidebar();
        }}
      >
        <ThemeToggle />
        <DocumentTree categories={categories} documents={documents} />
      </aside>
      {isSidebarOpen && (
        <div className="sidebar-backdrop" onClick={closeSidebar} />
      )}
      <div className="app-main">
        <Header
          isSidebarOpen={isSidebarOpen}
          onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
        />
        <main className="app-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/d/:documentId" element={<DocumentView />} />
            <Route path="/c/:categoryId" element={<CategoryView />} />
            <Route element={<AuthRoute />}>
              <Route path="/favorites" element={<FavoritesView />} />
            </Route>
            <Route element={<AuthRoute needsAdmin={true} />}>
              <Route path="/admin" element={<AdminEditor />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </>
  );
}

export default App;
