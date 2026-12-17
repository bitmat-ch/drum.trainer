import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			preprocess: vitePreprocess(),
			// The app is a pure SPA (ssr = false in +layout.ts), so it builds to
			// static files. Every unknown path falls back to index.html, where the
			// client-side router takes over.
			adapter: adapter({ pages: 'build', assets: 'build', fallback: 'index.html' }),

			// Check for a new deployment every 5 minutes. `updated` then shows the
			// reload notice, and the next link click does a full page load.
			version: { pollInterval: 5 * 60 * 1000 }
		})
	],
	server: {
		proxy: {
			'/api': {
				target: 'http://localhost:8080',
				changeOrigin: true
			}
		}
	}
});
