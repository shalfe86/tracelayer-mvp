import type { Metadata } from "next";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { TopBar } from "@/components/TopBar";

// Use standard sans font, removing local font imports for simplicity
export const metadata: Metadata = {
  title: "Trace Layer Dashboard",
  description: "High-fidelity AI event monitoring dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`bg-background text-foreground antialiased min-h-screen`}
      >
        <Sidebar />
        <TopBar />
        <main className="pl-64 pt-16 min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
