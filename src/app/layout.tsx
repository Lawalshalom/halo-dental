import type { Metadata } from "next";
import { Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "leaflet/dist/leaflet.css";

const montserrat = Montserrat({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Halo Dental - Mobile Dental Services in Ibadan",
    template: "%s | Halo Dental",
  },
  description:
    "Get professional dental care at your doorstep in Ibadan, Nigeria. Halo Dental offers dental consultations, scaling & polishing, teeth whitening, and fillings — all at your home or office.",
  keywords: [
    "mobile dental service",
    "dentist Ibadan",
    "dental care Nigeria",
    "teeth whitening Ibadan",
    "dental scaling",
    "home dentist",
    "Halo Dental",
  ],
  openGraph: {
    title: "Halo Dental - Mobile Dental Services in Ibadan",
    description: "Professional dental care at your doorstep. Healthy Smiles, Happy Lives.",
    type: "website",
    locale: "en_NG",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${montserrat.variable} ${playfairDisplay.variable} antialiased`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
        />
      </body>
    </html>
  );
}
