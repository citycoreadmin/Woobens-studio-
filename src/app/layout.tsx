import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LangProvider } from "@/components/LangProvider";
import { Footer, Header } from "@/components/Chrome";

export const metadata: Metadata = {
  title: "WOOBENS STUDIO — Building the Future of Digital Worlds",
  description: "Official website of WOOBENS STUDIO: OKAP CITY RP and CityCore Admin.",
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/branding/woobens-studio.png` },
};

export const viewport: Viewport = { themeColor: "#05060d", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body>
        <LangProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}
