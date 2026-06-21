import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/components/Providers";

export const metadata: Metadata = {
  title: "Nidhin Sanju — Creative Developer",
  description:
    "MERN Stack Developer building award-winning digital experiences through high-performance code and immersive animations.",
  authors: [{ name: "Nidhin Sanju" }],
  openGraph: {
    title: "Nidhin Sanju — Creative Developer",
    description:
      "MERN Stack Developer building award-winning digital experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
