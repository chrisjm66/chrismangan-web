import { writeFile } from 'node:fs/promises';

const { Server } = await import(
	new URL('../.svelte-kit/output/server/index.js', import.meta.url).href
);
const { manifest } = await import(
	new URL('../.svelte-kit/output/server/manifest.js', import.meta.url).href
);

// Render the existing error component at build time; no server or browser JS is deployed.
const server = new Server(manifest);
await server.init({ env: {} });
const response = await server.respond(new Request('https://static.invalid/__not_found__'), {
	getClientAddress: () => '127.0.0.1'
});
if (response.status !== 404) {
	throw new Error(`Expected a 404 page, received ${response.status}`);
}
await writeFile('build/404.html', await response.text());
