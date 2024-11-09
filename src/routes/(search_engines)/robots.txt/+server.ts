import { ORIGIN } from ".."

// Defined here instead of being static,
// because Google wants the paths to be absolute starting with the hostname,
// which depends on the environment.

const robots = `
User-agent: *

# static
Disallow: /manifest.json
Disallow: /.well-known

# sitemap
Sitemap: ${ORIGIN}/sitemap.txt
`.trim()

/**
 * Robots definition that is crawled by search engines.
 *
 * @returns robots.txt
 */
export async function GET() {
    return new Response(robots)
}
