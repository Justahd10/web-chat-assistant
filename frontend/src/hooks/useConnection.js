import { useState, useEffect } from "react";

export default function useConnection() {
  const [connected, setConnected] = useState(navigator.onLine);

  useEffect(() => {
    const toggleNotConnected = () => setConnected(false);
    const toggleConnected = () => setConnected(true);

    window.addEventListener("offline", toggleNotConnected);
    window.addEventListener("online", toggleConnected);

    return () => {
      window.removeEventListener("offline", toggleNotConnected);
      window.removeEventListener("online", toggleConnected);
    };
  }, []);

  return { connected };
}