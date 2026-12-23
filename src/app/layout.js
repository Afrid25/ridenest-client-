import { Manrope } from "next/font/google";
import { AuthProvider } from "@/context/AuthContext";
import "./globals.css";

// Ekta font-i shob jaygay. Variable font, tai weight alada likhte hoy na
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

// title.template: kono page e title dile "Vehicles | RideNest" hobe
export const metadata = {
  title: {
    default: "RideNest | Your Journey, Your Ride",
    template: "%s | RideNest",
  },
  description:
    "Rent cars and bikes by the day. Browse vehicles, book online and pay securely.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${manrope.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
