import { cookies } from "next/headers";
import { NextIntlClientProvider } from "next-intl";
// import Footer from "@/components/Footer";
import { Footer } from "@/components/Footer";
import Header from "@/components/Header";
import { Providers } from "./providers";
import ScrollToTop from "@/components/ScrollToTop";
import { Inter } from "next/font/google";
import "react-modal-video/css/modal-video.css";
import "node_modules/react-modal-video/css/modal-video.css";
import "../styles/index.css";
import { getLocale, getMessages } from "next-intl/server";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Head from 'next/head';
const inter = Inter({ subsets: ["latin"] });

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const messages = await getMessages();
  const locale = await getLocale();
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  return (
    <html suppressHydrationWarning lang={locale} dir={dir}>
      {/*
        <head /> will contain the components returned by the nearest parent
        head.js. Find out more at https://beta.nextjs.org/docs/api-reference/file-conventions/head
      */}
      <head />
      <body className={`bg-[#FCFCFC] dark:bg-[#FCFCFC] ${inter.className}`}>
        <NextIntlClientProvider messages={messages}>
          <Providers>
            <Header locale={undefined} />
            {children}
            <Footer />
            <ScrollToTop />
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}


