import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-green-eight-71.vercel.app"),
  title: "Varun Saraswat — React, Next.js & Full-Stack Developer",
  description: "Varun Saraswat is a software developer in Ahmedabad with 3+ years of experience building React, Next.js, TypeScript and Node.js applications across enterprise, fintech and commerce.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Varun Saraswat — Software Developer",
    description: "Thoughtful interfaces. Practical engineering. Explore selected work across React, Next.js and full-stack development.",
    url: "https://portfolio-green-eight-71.vercel.app",
    type: "website"
  },
  robots: { index: true, follow: true },
  icons: { icon: "/icon.svg" }
};

export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
