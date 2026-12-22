export const SITE_LOGO_STR = 'Щоденці';

export const AUTH_PAGES = [
  '/login',
  '/register',
];

const LOCAL_NEXT_SITE_URL = 'http://localhost:3000';
const LOCAL_NODE_SITE_URL = 'http://localhost:3030';

export const SITE_URL = process.env.NEXT_PUBLIC_API_URL || LOCAL_NEXT_SITE_URL;
export const NEXT_SERVER_URL = process.env.NEXT_PUBLIC_API_URL || LOCAL_NEXT_SITE_URL;
export const NODE_SERVER_URL = process.env.NODE_PUBLIC_API_URL || LOCAL_NODE_SITE_URL;
