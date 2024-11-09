<script lang="ts">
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
        <link rel="alternate" hreflang={lang} href={path} />
    {/each}
</svelte:head>
