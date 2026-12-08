import { Link, useParams } from "react-router-dom";
import { useCategories } from "../../context/CategoriesContext";
import { useDocuments } from "../../context/DocumentsContext";
import { type Category, type Document } from "../../types";
import "./CategoryView.css";

type DirectoryProps = {
  parentId: string;
  categories: Category[];
  documents: Document[];
};

// Create a list of the subcategories and documents inside a category
function Directory({ parentId, categories, documents }: DirectoryProps) {
  const subcategories = categories.filter(
    ({ categoryParent }) => categoryParent === parentId,
  );
  const files = documents.filter(({ category }) => category === parentId);
  if (!subcategories.length && !files.length) return null;

  return (
    <ul className="directory">
      {subcategories.map((subcategory) => (
        <li key={subcategory._id} className="directory-folder">
          {subcategory.hasPage ? (
            <Link to={`/c/${subcategory._id}`}>{subcategory.name}</Link>
          ) : (
            subcategory.name
          )}
          <Directory
            parentId={subcategory._id}
            categories={categories}
            documents={documents}
          />
        </li>
      ))}
      {files.map((document) => (
        <li key={document._id} className="directory-file">
          <Link to={`/d/${document._id}`}>{document.name}</Link>
        </li>
      ))}
    </ul>
  );
}

function CategoryView() {
  const { categoryId } = useParams();
  const { categories } = useCategories();
  const { documents } = useDocuments();
  const category = categories.find(({ _id }) => _id === categoryId);
  const isEmpty =
    !categories.some(({ categoryParent }) => categoryParent === categoryId) &&
    !documents.some((document) => document.category === categoryId);

  if (!category) {
    return <p>Category not found</p>;
  }

  return (
    <div className="page">
      <h2>{category.name}</h2>
      {category.description && <p className="hint">{category.description}</p>}
      {isEmpty ? (
        <p>This category is empty.</p>
      ) : (
        <Directory
          parentId={category._id}
          categories={categories}
          documents={documents}
        />
      )}
    </div>
  );
}

export default CategoryView;
