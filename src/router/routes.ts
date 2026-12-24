export const routes = [
    '/',
    '/about',
    '/experience',
    '/education',
    '/skills',
    '/projects',
] as const;
export type Route = (typeof routes)[number];
