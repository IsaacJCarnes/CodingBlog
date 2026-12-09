import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCategories } from "../../context/CategoriesContext";
import { useDocuments } from "../../context/DocumentsContext";
import { type Document } from "../../types";
import { getLineage, getLineageLabel } from "../../utils";

function FavoritesView() {
  const { favorites } = useAuth();
  const { categories } = useCategories();
  const { documents } = useDocuments();

  // Favorite documents grouped under their category's full path
  const groups = new Map<string, Document[]>();
  for (const document of documents) {
    if (!favorites.includes(document._id)) continue;
    const category = categories.find(({ _id }) => _id === document.category);
    const label = category
      ? getLineageLabel(getLineage(category, categories))
      : "Uncategorized";
    groups.set(label, [...(groups.get(label) ?? []), document]);
  }
  const sortedGroups = [...groups].sort(([a], [b]) => a.localeCompare(b));

  return (
    <div className="page">
      <h2>Favorites</h2>
      {sortedGroups.length ? (
        sortedGroups.map(([label, groupDocuments]) => (
          <section key={label}>
            <h3 className="hint">{label}</h3>
            <ul className="directory">
              {groupDocuments.map((document) => (
                <li key={document._id} className="directory-file">
                  <Link to={`/d/${document._id}`}>{document.name}</Link>
                </li>
              ))}
            </ul>
          </section>
        ))
      ) : (
        <p>
          No favorites yet. Use the Favorite button on a document to add one.
        </p>
      )}
    </div>
  );
}

export default FavoritesView;
