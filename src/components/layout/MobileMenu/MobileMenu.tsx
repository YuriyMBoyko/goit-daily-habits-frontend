'use client';

import { usePathname } from 'next/navigation';
import css from './MobileMenu.module.css';
import HeaderNavigation from '../HeaderNavigation/HeaderNavigation';
import { isAuthPage } from '@/consts/consts';
import { useMobileMenu } from '@/contexts/MobileMenuContext';

export default function MobileMenu() {
  const pathname = usePathname();
  const { isOpen, headerHeight } = useMobileMenu();

  return (
    <>
      {!isAuthPage(pathname) && 
        <div className={`${css.mobile_menu_overlay} ${isOpen && css.is_open}`}
          style={{ '--header-height': `${headerHeight}px` } as React.CSSProperties}
        >
          <div className={css.mobile_menu}>
            <div className={css.mobile_menu_container}>
              <HeaderNavigation variant='nav_in_mobile'/>
            </div>
          </div>
        </div>
      }
    </>
  );
}