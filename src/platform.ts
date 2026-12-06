// Build target: `vite build --mode extension` produces the Chrome extension,
// any other mode produces the standalone website.
export const IS_EXTENSION = import.meta.env.MODE === 'extension';

// Chrome Web Store listing for the extension, linked from the website's welcome page.
export const CHROME_WEB_STORE_URL = 'https://chromewebstore.google.com/detail/seed/cjhhjccmiodhdpibcgjhnlgijoohciek';
