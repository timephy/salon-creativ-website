<script lang="ts">
    const {
        pageName,
        description,
    }: {
        pageName: string | null
        description: string
    } = $props()

    const TITLE = "Salon CreAtiv"
</script>

<svelte:head>
    <title>{pageName ? `${TITLE} – ${pageName}` : TITLE}</title>
    <meta name="description" content={description} />
</svelte:head>
