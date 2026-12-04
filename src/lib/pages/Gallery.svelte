<script lang="ts" module>
    import type { Picture } from "@sveltejs/enhanced-img"

    export const galleryImagesSmall: Picture[] = (() => {
        const images = import.meta.glob("#images/gallery/**/*.{avif,gif,heif,jpeg,jpg,png,tiff,webp,svg}", {
            eager: true,
            query: {
                enhanced: true,
                w: "200;400",
            },
        }) as Record<string, { default: Picture }>
        return Object.values(images).map((img) => img.default)
    })()
    export const galleryImagesLarge: Picture[] = (() => {
        const images = import.meta.glob("#images/gallery/**/*.{avif,gif,heif,jpeg,jpg,png,tiff,webp,svg}", {
            eager: true,
            query: {
                enhanced: true,
                w: "400;800",
            },
        }) as Record<string, { default: Picture }>
        return Object.values(images).map((img) => img.default)
    })()

    /* ============================================================================================================== */

    const CONTENT = {
        de: {
            title: "Galerie",
            description:
                "Einblicke in unsere Arbeit: Haarschnitte, Colorationen, Stylings, Makeup und Brautstyling von Salon CreAtiv in Südtirol.",
        },
        it: {
            title: "Galleria",
            description:
                "Uno sguardo ai nostri lavori: tagli, colorazioni, acconciature, trucco e styling per spose di Salon CreAtiv in Alto Adige.",
        },
        en: {
            title: "Gallery",
            description:
                "A look at our work: haircuts, coloring, styling, makeup and bridal styling by Salon CreAtiv in South Tyrol.",
        },
    }
</script>

<script lang="ts">
    import { page } from "$app/state"
    import { detectLang, routes } from "#lib"
    import AlternateLinks from "#lib/elements/AlternateLinks.svelte"
    import Seo from "#lib/elements/Seo.svelte"

    const LANG = $derived(detectLang(page))
    const content = $derived(CONTENT[LANG])
</script>

<AlternateLinks routes={routes.gallery} />
<Seo pageName={content.title} description={content.description} />

<div class="section stack text-center">
    <h1>{content.title}</h1>

    <div class="columns-1 gap-6 md:columns-2 lg:columns-3 [&>picture:not(:first-child)>img]:mt-6">
        {#each galleryImagesLarge as src (src.img.src)}
            <enhanced:img {src} alt="" />
        {/each}
    </div>
</div>
