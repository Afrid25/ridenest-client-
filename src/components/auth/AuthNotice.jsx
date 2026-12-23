// Server na thaka porjonto submit korle ei message dekhai. Kono fake login hoy na
export default function AuthNotice({ isVisible }) {
  if (!isVisible) return null;

  return (
    <p role="status" className="rounded-md bg-muted px-3 py-2 text-sm text-foreground">
      This will work when the server is connected.
    </p>
  );
}
