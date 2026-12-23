import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { showServerError } from "@/lib/formErrors";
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
      setFormError(showServerError(error, setFieldError));
      setIsSending(false);
    }
  };

  return { sendAuthRequest, isSending, formError };
}
