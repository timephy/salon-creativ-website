<script lang="ts" module>
    export const galleryImages: string[] = (() => {
        const images = import.meta.glob("/static/images/gallery/*.{avif,gif,heif,jpeg,jpg,png,tiff,webp,svg}", {
            eager: true,
        }) as Record<string, { default: string }>
        return Object.values(images).map((image) => image.default.replace("/static", ""))
    })()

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

<div class="section stack text-center">
    <h1>{content.title}</h1>

    <div class="columns-1 gap-6 md:columns-2 lg:columns-3 [&>img:not(:first-child)]:mt-6">
        {#each Object.values(galleryImages) as src}
            <img {src} alt="" />
        {/each}
    </div>
</div>
