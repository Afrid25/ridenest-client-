import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";

// Public page gulor common frame: Navbar, majhkhane page, Footer
export default function PublicLayout({ children }) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-md focus:bg-card focus:px-3 focus:py-2 focus:text-sm focus:ring-2 focus:ring-primary"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="flex flex-1 flex-col">
        {children}
      </main>
      <Footer />
    </>
  );
}
