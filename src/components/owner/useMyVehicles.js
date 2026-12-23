import { useEffect, useState } from "react";
import { api } from "@/lib/api";

// Owner er nijer shob vehicle (hidden soho) ane. List page ar edit page duto-i eta use kore.
// status: "loading" | "ready" | "error"
export default function useMyVehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  // Eta bartle effect abar chole, mane abar load
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    let isCancelled = false;

    async function loadVehicles() {
      try {
        const result = await api("/vehicles/mine");
        if (isCancelled) return;
        setVehicles(result.data);
        setStatus("ready");
      } catch (error) {
        if (isCancelled) return;
        setErrorMessage(error.message);
        setStatus("error");
      }
    }

    loadVehicles();
    return () => {
      isCancelled = true;
    };
  }, [reloadCount]);

  const reload = () => {
    setStatus("loading");
    setReloadCount((count) => count + 1);
  };

  return { vehicles, setVehicles, status, errorMessage, reload };
}
