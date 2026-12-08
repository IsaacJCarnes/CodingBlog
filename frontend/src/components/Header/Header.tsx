import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/AppProvider";
import LoginRegisterModal from "../LoginRegisterModal";
function Header() {
  const auth = useContext(AuthContext);
  const [isModalOpen, setIsModalOpen] = useState(false);
  if (!auth) {
    throw new Error("Connection with AuthProvider not established");
  }
  const { isAuthenticated, isAdmin, logout } = auth;
  return (
    <header>
      <h1>Coding Blog</h1>
      <ul>
        <li>
          {isAuthenticated ? (
            <div>
              {isAdmin && (
                <Link to="/admin">
                  <button className="custom-button">Admin</button>
                </Link>
              )}
              <button className="custom-button" onClick={logout}>
                Logout
              </button>
            </div>
          ) : (
            <button
              className="custom-button"
              onClick={() => setIsModalOpen(true)}
            >
              Login
            </button>
          )}
        </li>
      </ul>
      {isModalOpen && (
        <LoginRegisterModal onClose={() => setIsModalOpen(false)} />
      )}
    </header>
  );
}

export default Header;
