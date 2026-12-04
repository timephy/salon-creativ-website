<script lang="ts">
    import type { Lang } from "#lib/lang.ts"
    import { href, type Route } from "#lib/routes.ts"

    const {
        routes,
    }: {
        routes: Record<Lang, Route>
    } = $props()
</script>

<svelte:head>
    {#each Object.entries(routes) as [lang, path] (lang)}
        <link rel="alternate" hreflang={lang} href={href(path)} />
    {/each}
</svelte:head>
