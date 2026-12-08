import { createContext } from "react";
import { type Document } from "../types";
import useRequiredContext from "../hooks/useRequiredContext";

const DocumentsContext = createContext<{
  documents: Document[];
  saveDocument: (values: Omit<Document, "_id">, id?: string) => Promise<void>;
} | null>(null);

export const useDocuments = () => useRequiredContext(DocumentsContext);

export default DocumentsContext;
