import { useContext, type Context } from "react";

// Reads a context, throwing if the component is outside AppProvider
export default function useRequiredContext<T>(context: Context<T | null>) {
  const value = useContext(context);
  if (!value) {
    throw new Error("Connection with AppProvider not established");
  }
  return value;
}
