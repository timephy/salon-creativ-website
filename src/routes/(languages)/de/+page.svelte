<script lang="ts">
    import { base } from "$app/paths"
    import Home from "$lib/pages/Home.svelte"
</script>

<!-- NOTE: Setting a canonical url, because this page is duplicated as the index ("/") -->
<svelte:head>
    <link rel="canonical" href="{base}/" />
</svelte:head>

<Home />
