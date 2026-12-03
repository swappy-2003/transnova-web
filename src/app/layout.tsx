import type { Metadata } from "next";
import { Mulish, Instrument_Sans, Source_Code_Pro } from "next/font/google";
import "./globals.css";

const mulish = Mulish({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-mulish",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument",
  display: "swap",
});

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-source-code",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Transnova — Move Money Globally in Minutes",
  description:
    "India-first global money transfer and multi-currency wallet. Send across borders with transparent flat fees, live mid-market rates, and instant local bank payouts.",
  openGraph: {
    title: "Transnova — Move Money Globally in Minutes",
    description:
      "Send money from India and across borders in under 3 minutes with zero hidden FX markups.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Transnova — Move Money Globally in Minutes",
    description:
      "India-first global money transfers settling into local banks in minutes.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${mulish.variable} ${instrumentSans.variable} ${sourceCodePro.variable}`}
    >
      <body className="antialiased selection:bg-[#C2FFD1] selection:text-[#101310]">
        {children}
      </body>
    </html>
  );
}
