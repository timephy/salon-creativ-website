import { routes } from "$lib"
import { ORIGIN } from ".."

// Defined here instead of being static,
// because Google wants the paths to be absolute starting with the hostname,
// which depends on the environment.

const sitemap = [
    ...Object.values(routes.home).map((id) => `${ORIGIN}${id}`),
    ...Object.values(routes.story).map((id) => `${ORIGIN}${id}`),
    ...Object.values(routes.gallery).map((id) => `${ORIGIN}${id}`),
].join("\n")

/**
 * Sitemap definition that is crawled by search engines.
 *
 * @returns sitemap.txt
 */
export async function GET() {
    return new Response(sitemap)
}
