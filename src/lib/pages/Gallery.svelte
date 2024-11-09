<script lang="ts" module>
    const CONTENT = {
        de: {
            title: "Galerie",
        },
        it: {
            title: "Galeria",
        },
        en: {
            title: "Gallery",
        },
    }
</script>

<script lang="ts">
    import { page } from "$app/stores"
    import { detectLang, routes } from "$lib"
    import AlternateLinks from "$lib/elements/AlternateLinks.svelte"
    import Seo from "$lib/elements/Seo.svelte"

    const LANG = $derived(detectLang($page))
    const content = $derived(CONTENT[LANG])
</script>

<AlternateLinks routes={routes.gallery} />
<Seo pageName={content.title} description={"content.philosophy.content"} />

Gallery
