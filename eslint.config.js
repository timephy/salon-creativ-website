import js from "@eslint/js"
import ts from "typescript-eslint"
import svelte from "eslint-plugin-svelte"
import prettier from "eslint-config-prettier/flat"
import globals from "globals"
import { defineConfig, globalIgnores } from "eslint/config"

export default defineConfig(
    js.configs.recommended,
    ts.configs.recommended,
    svelte.configs.recommended,
    prettier,
    svelte.configs.prettier,
    {
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.node,
            },
        },
    },
    {
        files: ["**/*.svelte", "**/*.svelte.ts", "**/*.svelte.js"],
        languageOptions: {
            parserOptions: {
                parser: ts.parser,
            },
        },
    },
    {
        rules: {
            // Links are resolved through `href()` (src/lib/routes.ts) or passed into `ButtonLink` as props,
            // neither of which the rule can follow.
            "svelte/no-navigation-without-resolve": ["error", { ignoreLinks: true }],
        },
    },
    globalIgnores(["build/", ".svelte-kit/", "dist/"]),
)
