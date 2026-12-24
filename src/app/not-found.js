import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";

// Bhul URL e gele ei page. (public) layout er baire, tai Navbar ar Footer nijei boshai
export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Page not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          The link may be old or mistyped.
        </p>
        <Link href="/vehicles" className={`${buttonVariants({ size: "lg" })} mt-4`}>
          Browse vehicles
        </Link>
      </main>
      <Footer />
    </>
  );
}
