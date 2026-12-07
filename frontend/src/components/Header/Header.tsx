import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/AppProvider";
function Header() {
  const auth = useContext(AuthContext);
  if (!auth) {
    throw new Error("Connection with AuthProvider not established");
  }
  const { isAuthenticated, logout } = auth;
  return (
    <header>
      <h1>Coding Blog</h1>
      <ul>
        <li>
          {isAuthenticated ? (
            <div>
              <Link to="/admin">
                <button className="custom-button">Admin</button>
              </Link>
              <button className="custom-button" onClick={logout}>
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login">
              <button className="custom-button">Login</button>
            </Link>
          )}
        </li>
      </ul>
    </header>
  );
}

export default Header;
