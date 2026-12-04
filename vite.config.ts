import adapter from "@sveltejs/adapter-static"
import { enhancedImages } from "@sveltejs/enhanced-img"
import { sveltekit } from "@sveltejs/kit/vite"
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "vite"

export default defineConfig({
    plugins: [
        tailwindcss(),
        enhancedImages(),
        sveltekit({
            // Consult https://svelte.dev/docs/kit/integrations
            // for more information about preprocessors
            preprocess: vitePreprocess(),

            adapter: adapter({
                strict: true,
                fallback: "404.html",
                pages: "build",
                precompress: true,
            }),
            paths: {
                // base: process.argv.includes("dev") ? "" : process.env.BASE_PATH,
                // NOTE: will not allow `base` from `$app/paths` to be relative (e.g. `..`, so it is able to be `replace`d)
                relative: false,
            },
            // Kit 3 polls for new app versions hourly by default; Kit 2 did not poll, keep it that way.
            version: { pollInterval: 0 },

            compilerOptions: {
                // TODO: not yet possible as `svelte-awesome` is still using the old syntax
                //     runes: true,
            },
        }),
    ],
    assetsInclude: ["./static/**"],
})
