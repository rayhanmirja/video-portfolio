import { Anton, Archivo, Mrs_Saint_Delafield } from "next/font/google";
import "./globals.css";

const display = Anton({ weight: "400", subsets: ["latin"], variable: "--font-display", display: "swap" });
const text = Archivo({ subsets: ["latin"], variable: "--font-text", display: "swap" });
const script = Mrs_Saint_Delafield({ weight: "400", subsets: ["latin"], variable: "--font-script", display: "swap" });

const site = "https://rayhanmirja-video.vercel.app";

export const metadata = {
  metadataBase: new URL(site),
  title: "Md. Rayhan Mirja: video editor in Dhaka",
  description: "Car films, music reels and YouTube edits by a Dhaka video editor, cut, graded and mixed in DaVinci Resolve.",
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    url: site,
    title: "Md. Rayhan Mirja, video editor in Dhaka",
    description: "Car films, music reels and the Carfinity channel, edited in DaVinci Resolve.",
    images: [{ url: "/share.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  other: { "site-kind": "other", "page-type": "service" },
};

export const viewport = { themeColor: "#0b0707" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-type="service" className={`${display.variable} ${text.variable} ${script.variable}`}>
      <body>{children}</body>
    </html>
  );
}
