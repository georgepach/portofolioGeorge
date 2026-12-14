// @ts-check
import { defineConfig } from 'astro/config';

// Strip <!-- comments --> (e.g. TODO notes) from project markdown so they never reach the HTML.
function remarkStripComments() {
	const isComment = (n) => n.type === 'html' && /^\s*<!--[\s\S]*-->\s*$/.test(n.value);
	const walk = (node) => {
		if (!node.children) return;
		node.children = node.children.filter((c) => !isComment(c));
		node.children.forEach(walk);
	};
	return walk;
}

// Hosted on Cloudflare Pages (served from the domain root, so no `base`).
// TODO: set `site` to the final URL (e.g. 'https://<project>.pages.dev') for canonical / OG links.
export default defineConfig({
	markdown: { remarkPlugins: [remarkStripComments] },
});
