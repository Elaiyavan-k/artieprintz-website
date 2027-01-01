import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv, type PluginOption} from 'vite';

/** Makes ordering work in `npm run dev` and `npm run preview`. Vercel runs the api folder itself. */
function orderApi(env: Record<string, string>): PluginOption {
  const addApi = async (server: {middlewares: {use: (handler: any) => unknown}}) => {
    process.env.DISCORD_WEBHOOK_URL ||= env.DISCORD_WEBHOOK_URL || '';
    const {createApi} = await import('./server-api');
    server.middlewares.use(createApi());
  };
  return {name: 'order-api', configureServer: addApi, configurePreviewServer: addApi};
}

export default defineConfig(({mode, isSsrBuild}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss(), orderApi(env)],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    build: {
      // The SSR bundle is a throwaway used by scripts/prerender.mjs; it needs no static files.
      copyPublicDir: !isSsrBuild,
      chunkSizeWarningLimit: 1600,
      rollupOptions: {
        output: {
          manualChunks(id) {
            // Only libraries every page needs. Checkout-only ones stay in their own lazy chunks.
            if (/node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler|motion|motion-dom|motion-utils|framer-motion|zustand)[\\/]/.test(id)) {
              return 'vendor';
            }
          }
        }
      }
    },
  };
});
