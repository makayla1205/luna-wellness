
import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Luna Welness Co.",
  description: "Holistic Health & Lifestyle Coaching",
};

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    
      
      <div>
        <Navbar/>
        <div className="min-h-screen">
          {children}
        </div>
        
        <Footer/>
      </div>
    
  );
}
