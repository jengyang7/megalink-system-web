import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/lib/LanguageContext";

export const metadata: Metadata = {
  title: "Megalink System — Computer Repair & IT Solutions in Johor Bahru",
  description:
    "Megalink System has served Johor Bahru since 1992. Computer & laptop repair, SSD/RAM upgrades, AutoCount accounting software, printer repair, monitors, and trade-in. Call Mr Kong at +60 19-773 2988.",
  keywords: [
    "Megalink System",
    "Computer repair Johor Bahru",
    "Laptop repair JB",
    "AutoCount accounting",
    "Printer repair Johor",
    "Taman Daya computer shop",
    "电脑维修 新山",
    "Servis komputer Johor Bahru",
  ],
  openGraph: {
    title: "Megalink System — Computer Repair & IT Solutions",
    description:
      "Trusted computer service shop in Taman Daya, Johor Bahru since 1992.",
    type: "website",
    locale: "en_MY",
  },
  icons: {
    icon: "/logo-mark.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
