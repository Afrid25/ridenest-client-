// Server er message (jemon "Invalid email or password") form er niche dekhai
export default function FormError({ message }) {
  if (!message) return null;

  return (
    <p role="alert" className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
      {message}
    </p>
  );
}
