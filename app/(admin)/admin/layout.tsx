import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "../../globals.css";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Adnavbar";
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'
import{ Toaster } from "@/components/ui/sonner"

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Luna Welness Co.",
  description: "Holistic Health & Lifestyle Coaching",
};

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const supabase = await createClient()
  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) {
  redirect('/login')
  }

  return (
    
      <div className="min-h-screen">
        <Navbar/>
        <SidebarProvider className="h-screen">
            <Sidebar/>
            <SidebarTrigger />
            <main className="size-full overflow-scroll">
              <div className="m-10">
                {children}
              </div>
            </main>
            <Toaster />
        </SidebarProvider>
      </div>
    
  );
}
