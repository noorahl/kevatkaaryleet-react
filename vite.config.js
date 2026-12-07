import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import {defineConfig, loadEnv} from 'vite';

const DEFAULT_MENU_API_URL = 'http://127.0.0.1:3000/api/v1/menu/1';
const MENU_LCP_IMAGE_PATH = '/images/kasvis_kevatkaaryle.jpg';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const menuApiUrl = new URL(
    env.VITE_MENU_API || DEFAULT_MENU_API_URL,
    DEFAULT_MENU_API_URL,
  );
  const lcpImageUrl = new URL(
    env.VITE_MENU_LCP_IMAGE_URL || MENU_LCP_IMAGE_PATH,
    menuApiUrl.origin,
  ).href;

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'preload-menu-lcp-image',
        transformIndexHtml(html) {
          const preload = `<link rel="preload" as="image" href="${lcpImageUrl}" fetchpriority="high" />`;
          return html.replace('</head>', `  ${preload}\n</head>`);
        },
      },
    ],
  };
});
