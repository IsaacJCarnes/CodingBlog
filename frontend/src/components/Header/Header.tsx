import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import LoginRegisterModal from "../LoginRegisterModal";
import "./Header.css";

type HeaderProps = {
  isSidebarOpen: boolean;
  onMenuClick: () => void;
};

function Header({ isSidebarOpen, onMenuClick }: HeaderProps) {
  const { isAuthenticated, isAdmin, logout } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <header className="site-header">
      <button
        type="button"
        className="btn btn-secondary menu-btn"
        aria-label={`${isSidebarOpen ? "Close" : "Open"} sidebar`}
        aria-controls="sidebar"
        aria-expanded={isSidebarOpen}
        onClick={onMenuClick}
      >
        &#9776;
      </button>
      <h1><Link to="/">Coding Blog</Link></h1>
      <nav className="site-header-actions">
        {isAdmin && (
          <Link to="/admin" className="btn btn-secondary">
            Admin
          </Link>
        )}
        {isAuthenticated && (
          <Link to="/favorites" className="btn btn-secondary">
            Favorites
          </Link>
        )}
        {isAuthenticated ? (
          <button type="button" className="btn btn-secondary" onClick={logout}>
            Logout
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setIsModalOpen(true)}
          >
            Login
          </button>
        )}
      </nav>
      {isModalOpen && (
        <LoginRegisterModal onClose={() => setIsModalOpen(false)} />
      )}
    </header>
  );
}

export default Header;
