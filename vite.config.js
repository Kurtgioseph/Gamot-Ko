import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Injects the exact hashed Vite build assets (JS, CSS, latin woff2 fonts) into
 * dist/sw.js as APP_SHELL_URLS and all medicine photos as background MEDIA_URLS,
 * so iOS Safari ("Add to Home Screen") installs the SW in <1s and boots 100% offline.
 */
function injectSwManifestPlugin() {
  return {
    name: 'inject-sw-manifest',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const swPath = path.join(distDir, 'sw.js');
      if (!fs.existsSync(swPath)) return;

      const appShell = ['./', './index.html', './manifest.json', './icon.svg'];
      const assetsDir = path.join(distDir, 'assets');
      if (fs.existsSync(assetsDir)) {
        for (const file of fs.readdirSync(assetsDir).sort()) {
          if (
            file.endsWith('.js') ||
            file.endsWith('.css') ||
            (file.includes('latin') && file.endsWith('.woff2'))
          ) {
            appShell.push(`./assets/${file}`);
          }
        }
      }

      const mediaUrls = [];
      const medsDir = path.join(distDir, 'medicines');
      if (fs.existsSync(medsDir)) {
        for (const entry of fs.readdirSync(medsDir).sort()) {
          const full = path.join(medsDir, entry);
          if (fs.statSync(full).isFile()) {
            mediaUrls.push(`./medicines/${entry}`);
          }
        }
        const brandsDir = path.join(medsDir, 'brands');
        if (fs.existsSync(brandsDir)) {
          for (const file of fs.readdirSync(brandsDir).sort()) {
            mediaUrls.push(`./medicines/brands/${file}`);
          }
        }
      }

      const hash = crypto
        .createHash('sha256')
        .update(JSON.stringify(appShell))
        .digest('hex')
        .slice(0, 8);
      const cacheName = `gamot-ko-offline-v14-${hash}`;

      let sw = fs.readFileSync(swPath, 'utf8');
      sw = sw.replace("'__CACHE_NAME__'", JSON.stringify(cacheName));
      sw = sw.replace('__APP_SHELL_URLS__', JSON.stringify(appShell, null, 2));
      sw = sw.replace('__MEDIA_URLS__', JSON.stringify(mediaUrls, null, 2));
      fs.writeFileSync(swPath, sw, 'utf8');

      console.log(
        `[sw-manifest] ${cacheName}: ${appShell.length} app-shell files, ${mediaUrls.length} background media files`
      );
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), injectSwManifestPlugin()],
});
