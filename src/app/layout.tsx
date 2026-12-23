import type { Metadata } from "next";
import { inter, manrope } from "@/app/fonts";
import "../styles/styles.css";
import css from "./layout.module.css";
import { SITE_URL } from "../consts/consts";
import AuthProvider from "@/components/auth/AuthProvider/AuthProvider";
//import Header from '@/components/layout/Header/Header';
import Footer from "@/components/layout/Footer/Footer";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "Щоденці",
  description:
    "Щоденці — це блог про корисні звички, баланс і продуктивність. Ми ділимося простими ідеями та практиками, які допоможуть тобі бути ефективнішим щодня без зайвого стресу",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Щоденці",
    description:
      "Щоденці — це блог про корисні звички, баланс і продуктивність. Ми ділимося простими ідеями та практиками, які допоможуть тобі бути ефективнішим щодня без зайвого стресу",
    url: `${SITE_URL}`,
    type: "website",
    locale: "uk_UA",
  },
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="uk" className={`${inter.variable} ${manrope.variable}`}>
      <body>
        <Toaster position="top-right" />
        <AuthProvider>
          <main className={css.main}>{children}</main>

          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
