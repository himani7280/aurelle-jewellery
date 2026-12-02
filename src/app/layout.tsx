import type { Metadata } from "next";
import "./globals.css";
import MotionProvider from "@/components/MotionProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AURELLE_FONTS, SITE_CHROME } from "@/data/data";

export const metadata: Metadata = {
  title: SITE_CHROME.metadata.title,
  description: SITE_CHROME.metadata.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth bg-[#0B0909] overflow-x-clip">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href={AURELLE_FONTS.stylesheet} />
      </head>
      <body
        className={`min-h-screen w-full bg-[#0B0909] text-[#EDF3F1] ${AURELLE_FONTS.classes.body} antialiased selection:bg-[#2E4540] selection:text-[#FFFFFF] overflow-x-clip`}
      >
        <MotionProvider>
          <Navbar />
          <main className="w-full overflow-x-clip">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
