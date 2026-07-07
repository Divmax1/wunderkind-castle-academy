import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Wunderkind Castle Academy | Nurturing Future Champions",
  description:
    "Wunderkind Castle Academy offers world-class Creche, Nursery, and Primary education in Satellite Town, Lagos. Enroll your child today and nurture their potential.",
  keywords:
    "Wunderkind Castle Academy, school Lagos, Nursery school Satellite Town, Primary school Lagos, Creche Lagos, best school Satellite Town",
  openGraph: {
    title: "Wunderkind Castle Academy | Nurturing Future Champions",
    description:
      "Enroll your child at Wunderkind Castle Academy — a leading Creche, Nursery & Primary school in Satellite Town, Lagos.",
    type: "website",
    locale: "en_NG",
    siteName: "Wunderkind Castle Academy",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wunderkind Castle Academy | Nurturing Future Champions",
    description:
      "Enroll your child at Wunderkind Castle Academy — a leading Creche, Nursery & Primary school in Satellite Town, Lagos.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="font-poppins antialiased bg-white text-gray-800">
        {children}
      </body>
    </html>
  );
}
