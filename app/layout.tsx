import type { Metadata } from "next";
import { Inter, Averia_Serif_Libre } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const averiaSerif = Averia_Serif_Libre({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Blank Slate Academy | Childcare Center for Ages 3-6 | Chicago Suburbs",
  description:
    "A nurturing childcare center in the Chicago suburbs for children aged 3-6. Rooted in John Locke's Blank Slate, Maria Montessori's sensorial education, and Tagore's connection to nature. Coming 2026.",
  keywords: [
    "childcare",
    "preschool",
    "Chicago suburbs",
    "Montessori",
    "early childhood education",
    "ages 3-6",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${averiaSerif.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
