import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SidebarDrawer } from "@/components/sidebar/SidebarDrawer";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DevLab",
  description: "Ferramentas de auxílio ao desenvolvimento de software",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`h-full ${jetbrainsMono.variable} ${spaceGrotesk.variable}`}
    >
      <body className="flex h-screen overflow-hidden bg-bg-base text-text-primary antialiased">
        <SidebarDrawer>{children}</SidebarDrawer>
      </body>
    </html>
  );
}
