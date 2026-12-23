"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Input } from "@/components/ui/input";

// Password input er pashe show/hide button. react-hook-form er ref ar onChange props diye ashe
export default function PasswordInput({ id, ...inputProps }) {
  // Password dekha jacche kina
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => setIsVisible((visible) => !visible);

  return (
    <div className="relative">
      <Input
        id={id}
        type={isVisible ? "text" : "password"}
        className="h-10 pr-10"
        {...inputProps}
      />
      <button
        type="button"
        onClick={toggleVisibility}
        aria-label={isVisible ? "Hide password" : "Show password"}
        className="absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-md text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary"
      >
        {isVisible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
      </button>
    </div>
  );
}
