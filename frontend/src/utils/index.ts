import axios from "axios";
import { type Category } from "../types";

export function getErrorMessage(err: unknown) {
  if (axios.isAxiosError(err)) {
    if (!err.response) {
      return "Could not reach the server. Please try again.";
    }
    const data = err.response.data;
    if (typeof data?.message === "string") return data.message;
    if (typeof data === "string" && data && !data.startsWith("<")) return data;
  }
  return "Something went wrong. Please try again.";
}

// The category followed by each of its parents up to the top level
export function getLineage(category: Category, categories: Category[]) {
  const lineage: Category[] = [];
  let current: Category | undefined = category;
  while (current && !lineage.includes(current)) {
    lineage.push(current);
    const parentId: string | null | undefined = current.categoryParent;
    current = categories.find(({ _id }) => _id === parentId);
  }
  return lineage;
}

// A lineage written from the top level down, like "React / Hooks"
export function getLineageLabel(lineage: Category[]) {
  return lineage
    .map(({ name }) => name)
    .reverse()
    .join(" / ");
}
