import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./site.css";
import { Footer } from "./components/Footer";

const geistSans = localFont({
  src: "../public/fonts/Geist/Geist-VariableFont_wght.ttf",
  variable: "--font-geist-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.centrail.site"),
  title: { default: "CentRail – Budget & Bill Alerts for iPhone", template: "%s – CentRail" },
  description: "Track expenses, see your remaining monthly budget and get bill reminders on iPhone. Start offline without an account. Optional lifetime Pro upgrade.",
  openGraph: { siteName: "CentRail", type: "website", images: ["/centrail/alpine-rail.webp"] },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={geistSans.variable}>
        {children}
        <Footer />
      </body>
    </html>
  );
}
