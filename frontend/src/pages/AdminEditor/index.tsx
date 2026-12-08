import { useContext, useState } from "react";
import AuthContext from "../../context/AuthContext";
import CategoriesContext from "../../context/CategoriesContext";
import DocumentsContext from "../../context/DocumentsContext";
import { type Category } from "../../types";
import { getErrorMessage } from "../../utils";
import "./AdminEditor.css";

type ItemType = "category" | "document";

// The category followed by each of its parents up to the top level
function getLineage(category: Category, categories: Category[]) {
  const lineage: Category[] = [];
  let current: Category | undefined = category;
  while (current && !lineage.includes(current)) {
    lineage.push(current);
    const parentId: string | null | undefined = current.categoryParent;
    current = categories.find(({ _id }) => _id === parentId);
  }
  return lineage;
}

function AdminEditor() {
  const auth = useContext(AuthContext);
  const categoriesContext = useContext(CategoriesContext);
  const documentsContext = useContext(DocumentsContext);
  if (!auth || !categoriesContext || !documentsContext) {
    throw new Error("Connection with AppProvider not established");
  }
  const { categories, saveCategory } = categoriesContext;
  const { documents, saveDocument } = documentsContext;

  const [itemType, setItemType] = useState<ItemType>("category");
  const [selectedId, setSelectedId] = useState("");
  const [createdCount, setCreatedCount] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  if (!auth.isAdmin) {
    return <p>You must be logged in as an admin to view this page.</p>;
  }

  const isCategory = itemType === "category";
  const items = isCategory ? categories : documents;
  const category = isCategory
    ? categories.find(({ _id }) => _id === selectedId)
    : undefined;
  const document = isCategory
    ? undefined
    : documents.find(({ _id }) => _id === selectedId);

  const parentOptions = categories
    .map((option) => getLineage(option, categories))
    // A category can't be placed inside itself or one of its own children
    .filter((lineage) => !category || !lineage.includes(category))
    .map((lineage) => ({
      id: lineage[0]._id,
      label: lineage
        .map(({ name }) => name)
        .reverse()
        .join(" / "),
    }))
    .sort((a, b) => a.label.localeCompare(b.label));

  const select = (type: ItemType, id: string) => {
    setItemType(type);
    setSelectedId(id);
    setError("");
    setSuccess("");
  };

  const submit = async (form: HTMLFormElement) => {
    const data = new FormData(form);
    const text = (field: string) => String(data.get(field) ?? "");
    const name = text("name").trim();

    setSuccess("");
    if (!name) {
      setError("Name is required.");
      return;
    }
    setError("");
    setIsSaving(true);
    try {
      const id = selectedId || undefined;
      if (isCategory) {
        await saveCategory(
          {
            name,
            description: text("description"),
            // null rather than undefined so that an existing parent is cleared
            categoryParent: text("parent") || null,
            hasPage: data.has("hasPage"),
            expandable: data.has("expandable"),
          },
          id,
        );
      } else {
        await saveDocument(
          { name, content: text("content"), category: text("parent") },
          id,
        );
      }
      setSuccess(`${id ? "Updated" : "Created"} "${name}".`);
      // Changes the form's key, clearing it for the next new item
      if (!id) setCreatedCount((count) => count + 1);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="admin-editor stack">
      <div className="admin-editor-types">
        {(["category", "document"] as const).map((type) => (
          <button
            key={type}
            type="button"
            className="btn btn-secondary"
            aria-pressed={itemType === type}
            disabled={isSaving}
            onClick={() => itemType !== type && select(type, "")}
          >
            {type === "category" ? "Categories" : "Documents"}
          </button>
        ))}
      </div>

      <label className="field">
        Editing
        <select
          className="input"
          value={selectedId}
          disabled={isSaving}
          onChange={(event) => select(itemType, event.target.value)}
        >
          <option value="">New {itemType}</option>
          {items.map((item) => (
            <option key={item._id} value={item._id}>
              {item.name}
            </option>
          ))}
        </select>
      </label>

      <form
        className="stack"
        key={`${itemType}-${selectedId}-${createdCount}`}
        onSubmit={(event) => {
          event.preventDefault();
          if (!isSaving) submit(event.currentTarget);
        }}
      >
        <label className="field">
          Name
          <input
            name="name"
            className="input"
            defaultValue={(category ?? document)?.name}
            required
          />
        </label>

        <label className="field">
          {isCategory ? "Parent category" : "Category"}
          <select
            name="parent"
            className="input"
            defaultValue={category?.categoryParent ?? document?.category ?? ""}
            required={!isCategory}
          >
            <option value="">
              {isCategory ? "None (top level)" : "Select a category"}
            </option>
            {parentOptions.map(({ id, label }) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        </label>

        {isCategory ? (
          <>
            <label className="field">
              Description
              <textarea
                name="description"
                className="input"
                rows={3}
                defaultValue={category?.description}
              />
            </label>
            <label className="field-checkbox">
              <input
                name="hasPage"
                type="checkbox"
                defaultChecked={category?.hasPage ?? true}
              />
              Has its own page
            </label>
            <label className="field-checkbox">
              <input
                name="expandable"
                type="checkbox"
                defaultChecked={category?.expandable ?? true}
              />
              Expandable in the sidebar
            </label>
          </>
        ) : (
          <label className="field">
            Content
            <textarea
              name="content"
              className="input admin-editor-content"
              rows={16}
              defaultValue={document?.content}
              required
            />
            <small className="hint">
              For a code block: <code>\codeblock\your code\</code>
            </small>
          </label>
        )}

        <button
          type="submit"
          className="btn btn-primary admin-editor-save"
          disabled={isSaving}
        >
          {isSaving
            ? "Saving..."
            : `${selectedId ? "Save" : "Create"} ${itemType}`}
        </button>
      </form>

      {error && (
        <p className="message-error" role="alert">
          {error}
        </p>
      )}
      {success && (
        <p className="message-success" role="status">
          {success}
        </p>
      )}
    </div>
  );
}

export default AdminEditor;
