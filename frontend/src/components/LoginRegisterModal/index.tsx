import { useContext, useEffect, useRef, useState } from "react";
import { AuthContext } from "../../context/AppProvider";
import { getErrorMessage } from "../../utils";
import "./LoginRegisterModal.css";

function LoginRegisterModal({ onClose }: { onClose: () => void }) {
  const auth = useContext(AuthContext);
  if (!auth) {
    throw new Error("Connection with AuthProvider not established");
  }
  const { login, register } = auth;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isRegistering, setIsRegistering] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const title = isRegistering ? "Register" : "Login";

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  const closeModal = () => dialogRef.current?.close();

  const switchMode = () => {
    setIsRegistering(!isRegistering);
    setError("");
  };

  const submit = async (form: HTMLFormElement) => {
    const data = new FormData(form);
    const username = String(data.get("username") ?? "");
    const email = String(data.get("email") ?? "");
    const password = String(data.get("password") ?? "");

    setError("");
    setIsSubmitting(true);
    try {
      if (isRegistering) {
        await register(username, email, password);
      } else {
        await login(email, password);
      }
      closeModal();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="auth-modal"
      aria-labelledby="auth-modal-title"
      onClose={onClose}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeModal();
      }}
    >
      <div className="auth-modal-content">
        <h3 id="auth-modal-title">{title}</h3>
        <form
          className="stack"
          onSubmit={(event) => {
            event.preventDefault();
            if (!isSubmitting) submit(event.currentTarget);
          }}
        >
          {isRegistering && (
            <label className="field" key="username">
              Username
              <input
                name="username"
                className="input"
                autoComplete="username"
                required
              />
            </label>
          )}
          <label className="field" key="email">
            Email
            <input
              name="email"
              className="input"
              type="email"
              autoComplete="email"
              required
            />
          </label>
          <label className="field" key="password">
            Password
            <input
              name="password"
              className="input"
              type="password"
              autoComplete={isRegistering ? "new-password" : "current-password"}
              minLength={isRegistering ? 8 : undefined}
              required
            />
            {isRegistering && (
              <small className="hint">At least 8 characters</small>
            )}
          </label>
          {error && (
            <p className="message-error" role="alert">
              {error}
            </p>
          )}
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Please wait..." : title}
          </button>
        </form>
        <p className="auth-modal-switch">
          {isRegistering ? "Already have an account?" : "Need an account?"}{" "}
          <button
            type="button"
            className="btn btn-link"
            onClick={switchMode}
            disabled={isSubmitting}
          >
            {isRegistering ? "Login" : "Register"}
          </button>
        </p>
        <button
          type="button"
          className="btn auth-modal-close"
          aria-label="Close"
          onClick={closeModal}
        >
          x
        </button>
      </div>
    </dialog>
  );
}

export default LoginRegisterModal;
