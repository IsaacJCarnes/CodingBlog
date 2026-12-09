import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { getErrorMessage } from "../../utils";

// Adds or removes a document in the logged in user's favorites
function FavoriteButton({ documentId }: { documentId: string }) {
  const { isAuthenticated, favorites, toggleFavorite } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  if (!isAuthenticated) return null;

  const isFavorite = favorites.includes(documentId);

  const toggle = async () => {
    setError("");
    setIsSaving(true);
    try {
      await toggleFavorite(documentId);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="favorite-button">
      <button
        type="button"
        className="btn btn-secondary"
        aria-pressed={isFavorite}
        disabled={isSaving}
        onClick={toggle}
      >
        &#9733;
      </button>
      {error && (
        <p className="message-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default FavoriteButton;
