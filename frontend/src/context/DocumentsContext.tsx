import { createContext } from "react";
import { type Document } from "../types";
const DocumentsContext = createContext<{
  documents: Document[];
  saveDocument: (values: Omit<Document, "_id">, id?: string) => Promise<void>;
} | null>(null);

export default DocumentsContext;