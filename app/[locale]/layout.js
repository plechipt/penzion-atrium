import "./globals.css";


import { notFound } from "next/navigation";
import { Urbanist } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import IconLanguageSwitcher from "@/components/Other/IconLanguageSwitcher";

import { routing } from "@/routing";
import { Providers } from "./providers";

import Navbar from "@/components/Other/Navbar/Navbar";
import Footer from "@/components/Other/Footer/Footer";

const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  metadataBase: new URL("https://www.penziontrutnov.cz"),
  title: {
    default: "Penzion Atrium Trutnov",
    template: "%s | Penzion Atrium Trutnov",
  },
};

export default async function RootLayout({ children, params }) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html lang={locale}>
      <body className={urbanist.className}>
        <NextIntlClientProvider>
          <Providers>
            <Navbar />
            {children}
            <IconLanguageSwitcher />
            <Footer />
          </Providers>
        </NextIntlClientProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}