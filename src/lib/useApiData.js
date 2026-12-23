import { useEffect, useState } from "react";
import { api } from "@/lib/api";

// Ekta GET path theke data ane (list ba ekta item, duto-i). status: "loading" | "ready" | "error".
// path bodlale (jemon page 2) ba reload() dile abar load hoy
export default function useApiData(path, initialData = null) {
  const [reloadCount, setReloadCount] = useState(0);
  const requestKey = `${path}#${reloadCount}`;
  // Kon request er answer ekhon state e ache seta key diye mone rakhi
  const [result, setResult] = useState({ key: null, data: initialData, meta: null, errorMessage: "" });

  useEffect(() => {
    let isCancelled = false;

    async function load() {
      try {
        const response = await api(path);
        if (!isCancelled) setResult({ key: requestKey, data: response.data, meta: response.meta ?? null, errorMessage: "" });
      } catch (error) {
        if (!isCancelled) setResult((previous) => ({ ...previous, key: requestKey, errorMessage: error.message }));
      }
    }

    load();
    return () => {
      isCancelled = true;
    };
  }, [path, requestKey]);

  // Answer ashar age (ba notun path e) mane loading. Alada loading state lage na
  const isCurrent = result.key === requestKey;
  const status = !isCurrent ? "loading" : result.errorMessage ? "error" : "ready";

  // Hide/delete er por list e ekta item bodlate server e abar na giye state bodlai
  const setData = (update) =>
    setResult((previous) => ({ ...previous, data: typeof update === "function" ? update(previous.data) : update }));

  return {
    data: result.data,
    meta: result.meta,
    setData,
    status,
    errorMessage: result.errorMessage,
    reload: () => setReloadCount((count) => count + 1),
  };
}
