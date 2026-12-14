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

// Hosted on Cloudflare (served from the domain root, so no `base`).
export default defineConfig({
	site: 'https://portofoliogeorge.georgebinsar45.workers.dev',
	markdown: { remarkPlugins: [remarkStripComments] },
});
