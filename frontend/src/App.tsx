import { useEffect } from "react";
import axios from "axios";
import "./App.css";

export const API_URL = import.meta.env.VITE_API_URL;

function App() {
  useEffect(() => {
    const controller = new AbortController();

    const fetchTest = async () => {
      try {
        const response = await axios.get(`${API_URL}/test`, {
          signal: controller.signal,
        });
        console.log("Data ", response.data);
      } catch (err: any) {
        if (err.name !== "CanceledError") {
          console.log(err.message);
        }
      }
    };

    fetchTest();

    return () => controller.abort();
  }, []);

  return (
    <>
      <h1>Coding Blog</h1>
    </>
  );
}

export default App;
