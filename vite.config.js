import { defineConfig } from 'vite';
import handlebars from 'vite-plugin-handlebars';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

// Ini mantra wajib buat ngebaca folder di ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
  plugins: [
    handlebars({
      // Pastiin ngebidik folder src/components
      partialDirectory: resolve(__dirname, 'src/components'),
    }),
  ],
});