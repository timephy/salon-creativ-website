<script lang="ts" module>
    export const galleryImagesSmall: string[] = (() => {
        const images = import.meta.glob("$images/gallery/**/*.{avif,gif,heif,jpeg,jpg,png,tiff,webp,svg}", {
            eager: true,
            query: {
                enhanced: true,
                w: "200;400",
            },
        }) as Record<string, { default: string }>
        return Object.values(images).map((img) => img.default)
    })()
    export const galleryImagesLarge: string[] = (() => {
        const images = import.meta.glob("$images/gallery/**/*.{avif,gif,heif,jpeg,jpg,png,tiff,webp,svg}", {
            eager: true,
            query: {
                enhanced: true,
                w: "400;800",
            },
        }) as Record<string, { default: string }>
        return Object.values(images).map((img) => img.default)
    })()

    export const galleryImagesSmall_wedding: string[] = (() => {
        const images = import.meta.glob("$images/gallery/wedding/**/*.{avif,gif,heif,jpeg,jpg,png,tiff,webp,svg}", {
            eager: true,
            query: {
                enhanced: true,
                w: "200;400",
            },
        }) as Record<string, { default: string }>
        return Object.values(images).map((img) => img.default)
    })()
    export const galleryImagesLarge_wedding: string[] = (() => {
        const images = import.meta.glob("$images/gallery/wedding/**/*.{avif,gif,heif,jpeg,jpg,png,tiff,webp,svg}", {
            eager: true,
            query: {
                enhanced: true,
                w: "400;800",
            },
        }) as Record<string, { default: string }>
        return Object.values(images).map((img) => img.default)
    })()

    /* ============================================================================================================== */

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

    <div class="columns-1 gap-6 md:columns-2 lg:columns-3 [&>picture:not(:first-child)>img]:mt-6">
        {#each galleryImagesLarge as img}
            <enhanced:img src={img} alt="" />
        {/each}
    </div>
</div>
