import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Free 1:1 Digital Marketing Consultation | Helpful Rabin",
  description:
    "Book a free 1:1 digital marketing consultation and get a clear, customized marketing plan for your business.",
  openGraph: {
    title: "Get More Qualified Leads Every Month",
    description:
      "Book a free consultation and get a customized marketing plan based on what is working, what is not, and what to fix next.",
    type: "website",
    images: [
      {
        url: "/helpful-rabin-logo.png",
        width: 1792,
        height: 1024,
        alt: "Helpful Rabin",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Get More Qualified Leads Every Month",
    description:
      "Book a free 1:1 digital marketing consultation and get a customized marketing plan for your business.",
    images: ["/helpful-rabin-logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
