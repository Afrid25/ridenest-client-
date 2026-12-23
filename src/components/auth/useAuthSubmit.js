import { useState } from "react";
import { useRouter } from "next/navigation";
import { api, ApiError } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

// Sign in, sign up ar Google, tinta-i ek-i kaj kore: server e pathay, user save kore, redirect kore.
// Tai ek jaygay rakha
export default function useAuthSubmit({ redirectTo, setFieldError }) {
  const router = useRouter();
  const { setUser } = useAuth();
  // Request cholche kina. Button disable korte lage
  const [isSending, setIsSending] = useState(false);
  const [formError, setFormError] = useState("");

  const sendAuthRequest = async (path, body) => {
    setIsSending(true);
    setFormError("");

    try {
      const result = await api(path, { method: "POST", body });
      setUser(result.data);
      router.replace(redirectTo || "/dashboard");
    } catch (error) {
      showError(error);
      setIsSending(false);
    }
  };

  // Field wise error thakle input er niche, noile pura form er upor ekta message
  const showError = (error) => {
    const fieldErrors = error instanceof ApiError ? Object.entries(error.errors ?? {}) : [];

    if (fieldErrors.length > 0) {
      fieldErrors.forEach(([field, message]) => setFieldError(field, { message: String(message) }));
      return;
    }
    setFormError(error instanceof ApiError ? error.message : "Something went wrong. Please try again.");
  };

  return { sendAuthRequest, isSending, formError };
}
