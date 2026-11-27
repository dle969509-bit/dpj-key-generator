import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DPJ Key Generator",
  description: "Generate your DPJ access key after completing the link step."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi"><body>{children}</body></html>;
}