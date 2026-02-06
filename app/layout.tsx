import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { clsx } from "clsx";
import { Sidebar } from "@/components/Sidebar";
import GlobalToast from "@/components/GlobalToast";




const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AIGC Reverse Workbench",
  description: "Reverse Engineering AIGC Prompts",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={clsx(inter.variable, jetbrainsMono.variable, "font-sans antialiased bg-background text-foreground h-[100dvh] w-screen overflow-hidden flex")}>
        <GlobalToast />
        <Sidebar />
        <main className="flex-1 ml-0 md:ml-20 lg:ml-24 h-full relative z-10 pb-20 md:pb-0 overflow-hidden">
          {children}
        </main>
      </body>
    </html>
  );
}
