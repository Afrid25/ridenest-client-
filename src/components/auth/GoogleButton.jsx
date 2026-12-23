import { Button } from "@/components/ui/button";

// Placeholder. Asol Google login server ready hole bosabo
export default function GoogleButton({ onClick }) {
  return (
    <Button type="button" variant="outline" size="lg" className="h-10 w-full" onClick={onClick}>
      Continue with Google
    </Button>
  );
}
