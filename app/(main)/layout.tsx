
import type { Metadata } from "next";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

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
