export interface Category {
  _id: string;
  name: string;
  categoryParent?: string;
  hasPage: boolean;
  expandable: boolean;
}

export interface Document {
  _id: string;
  name: string;
  content: string;
  category: string;
}