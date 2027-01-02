export const SITE_LOGO_STR = 'Щоденці';

export const AUTH_PAGES = [
  '/auth/login',
  '/auth/register',
];

export const isAuthPage = (pathname: string) => AUTH_PAGES.includes(pathname);

export const SOCIALS = [
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/',
  },
  {
    id: 'x',
    label: 'X',
    href: 'https://x.com/',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: 'https://www.youtube.com/',
  },
];

const LOCAL_NEXT_SITE_URL = 'http://localhost:3000';
const LOCAL_NODE_SITE_URL = 'http://localhost:3030';

export const SITE_URL = process.env.NEXT_PUBLIC_API_URL || LOCAL_NEXT_SITE_URL;
export const NEXT_SERVER_URL = process.env.NEXT_PUBLIC_API_URL || LOCAL_NEXT_SITE_URL;
export const NODE_SERVER_URL = process.env.NODE_PUBLIC_API_URL || LOCAL_NODE_SITE_URL;

export const USERS_PER_PAGE = 12;
export const USERS_PER_PAGE_MIN = 5;

export const ARTICLES_PER_PAGE = 10;
export const ARTICLES_PER_PAGE_MIN = 5;