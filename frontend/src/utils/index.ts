import axios from "axios";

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