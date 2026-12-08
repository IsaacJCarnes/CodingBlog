import { Link } from "react-router-dom";

import "./DocumentTree.css";
import { type Category, type Document } from "../../types";

const DocumentTree = ({
  categories,
  documents,
  parentId,
}: {
  categories: Category[];
  documents: Document[];
  parentId?: string;
}) => {
  const categoryChildren = categories.filter(
    (category) => (category.categoryParent ?? undefined) === parentId,
  );

  if (!categoryChildren.length) {
    const documentChildren = documents.filter(
      (document) => document.category === parentId,
    );
    if (!documentChildren.length) return;
    return (
      <ul>
        {documentChildren.map((document) => (
          <li key={document._id}>
            <Link to={`/d/${document._id}`}>{document.name}</Link>
          </li>
        ))}
      </ul>
    );
  }

  return (
      <ul>
        {categoryChildren.map((category) => (
          <li key={category._id}>
            <details open>
              <summary
                className={`${category.expandable ? "" : "disabled"} ${category.hasPage ? "" : "noLink"}`}
                tabIndex={category.expandable ? undefined : -1}
              >
                {category.hasPage ? (
                  <Link to={`/c/${category._id}`}>{category.name}</Link>
                ) : (
                  category.name
                )}
              </summary>
              <DocumentTree
                categories={categories}
                documents={documents}
                parentId={category._id}
              />
            </details>
          </li>
        ))}
      </ul>
  );
};

export default DocumentTree;
