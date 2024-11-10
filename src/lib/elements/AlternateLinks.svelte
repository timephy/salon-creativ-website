<script lang="ts">
    import { base } from "$app/paths"
    import type { Lang } from "$lib/lang"
    import type { Route } from "$lib/routes"

    const {
        routes,
    }: {
        routes: Record<Lang, Route>
    } = $props()
</script>

<svelte:head>
    {#each Object.entries(routes) as [lang, path]}
        <link rel="alternate" hreflang={lang} href="{base}{path}" />
    {/each}
</svelte:head>
