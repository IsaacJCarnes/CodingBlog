export interface Category {
  _id: string;
  name: string;
  description?: string;
  categoryParent?: string | null;
  hasPage: boolean;
  expandable: boolean;
}

export interface Document {
  _id: string;
  name: string;
  content: string;
  category: string;
}

export type Theme = "light" | "dark";
