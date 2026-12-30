import type { Metadata } from 'next';
import { inter, manrope } from '@/app/fonts';
import '@/styles/styles.css';
import { Toaster } from 'react-hot-toast';
import { SITE_LOGO_STR, SITE_URL } from '@/consts/consts';
import css from './layout.module.css';
import TanStackProvider from '@/components/common/TanStackProvider/TanStackProvider';
import AuthProvider from '@/components/auth/AuthProvider/AuthProvider';
import MobileMenuProvider from '@/components/layout/MobileMenuProvider/MobileMenuProvider';
import Header from '@/components/layout/Header/Header';
import Footer from '@/components/layout/Footer/Footer';
import MobileMenu from '@/components/layout/MobileMenu/MobileMenu';
//import { getCurrentUser } from '@/lib/api/serverApi/users';
import CurrentUserCard from '@/components/common/AuthorCard/CurrentUserCard';

export const metadata: Metadata = {
  title: `${SITE_LOGO_STR}`,
  description: `${SITE_LOGO_STR} — це блог про корисні звички, баланс і продуктивність. Ми ділимося простими ідеями та практиками, які допоможуть тобі бути ефективнішим щодня без зайвого стресу`,
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: `${SITE_LOGO_STR}`,
    description: `${SITE_LOGO_STR} — це блог про корисні звички, баланс і продуктивність. Ми ділимося простими ідеями та практиками, які допоможуть тобі бути ефективнішим щодня без зайвого стресу`,
    url: `${SITE_URL}`,
    type: 'website',
    locale: 'uk_UA',
  },
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default async function RootLayout({ children }: RootLayoutProps) {
//  const user = await getCurrentUser();

  return (
    <html lang='uk' className={`${inter.variable} ${manrope.variable}`}>
      <body>
        <TanStackProvider>
          {/* <AuthProvider initialUser={user}> */}
          <AuthProvider>
            <MobileMenuProvider>
              <Header />

              <main className = {css.main}>
                <CurrentUserCard />
                {children}
              </main>

              <Footer />
              <MobileMenu />
            </MobileMenuProvider>
          </AuthProvider>
          <Toaster
            position='top-right'
            toastOptions={{
              duration: 8000,
              success: { 
                duration: 6000,
              },
              error: {
                duration: 10000,
              },
            }}
          />
        </TanStackProvider>
      </body>
    </html>
  );
}
