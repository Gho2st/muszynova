import { Poppins } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import "../globals.css";
import Nav from "../UI/Nav/Nav";
import Footer from "../UI/Footer/Footer";
import { notFound } from "next/navigation";
import { getMessages, setRequestLocale } from "next-intl/server";
import CookieConsent from "../UI/CookieConsent";
import Modal from "../UI/Modal";
import Script from "next/script";
import { GoogleTagManager } from "@next/third-parties/google";
import { ToastContainer } from "react-toastify";
import { DEFAULT_OG_IMAGE, SITE_URL, hreflang } from "@/lib/seo";

const font = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700"],
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// Domyślne metadane; strony nadpisują tytuł, opis, canonical i Open Graph
export const metadata = {
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    siteName: "Muszynova",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages({ locale });

  return (
    <html lang={hreflang(locale)}>
      <head>
        <Script id="consent-default" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('consent', 'default', {
              'ad_storage': 'denied',
              'ad_user_data': 'denied',
              'ad_personalization': 'denied',
              'analytics_storage': 'denied',
              'wait_for_update': 500
            });
          `}
        </Script>
      </head>
      <body className={`${font.className} pt-24`}>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ToastContainer
            position="top-right"
            autoClose={4000}
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
          />
          <Nav />
          <CookieConsent />
          <Modal />
          <main>{children}</main>
          <Footer />
          <GoogleTagManager gtmId="GTM-TR69S642" />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
