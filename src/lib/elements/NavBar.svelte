<script lang="ts">
    import { base } from "$app/paths"
    import { page } from "$app/stores"
    import { detectLang, detectRoute, routes, type Lang } from "$lib"
    import LogoText from "$lib/components/LogoText.svelte"
    import { routeNames, type RouteType } from "$lib/routes"

    const {
        class: CLASS,
    }: {
        class?: string
    } = $props()

    const LANG = $derived(detectLang($page))
    const ROUTE = $derived(detectRoute($page))
</script>

<div
    class="z-50 flex h-16 items-center justify-between gap-8 border-b-[0.5px] border-neutral-300 bg-cream/75 px-8 backdrop-blur-md md:px-16 {CLASS}"
>
    <div class="flex shrink-0 items-center">
        <a href="{base}{routes['home'][LANG]}" aria-label="Home">
            <h1 class="hidden">Salon CreAtiv</h1>
            <LogoText class="h-9 fill-black md:h-10" />
        </a>
    </div>

    <div class="flex justify-end gap-1 text-sm md:gap-2">
        {#snippet route(route: RouteType)}
            <a
                href="{base}{routes[route][LANG]}"
                class="p-2 underline-offset-[6px] {ROUTE === route ? 'underline' : ''}"
            >
                {routeNames[route][LANG]}
            </a>
        {/snippet}

        {@render route("home")}
        {@render route("story")}
        {@render route("wedding")}
        {@render route("gallery")}
    </div>

    <div class="flex justify-end gap-1 text-sm md:gap-2">
        {#snippet lang(lang: Lang)}
            <a href="{base}{routes[ROUTE][lang]}" class="p-2 underline-offset-[6px] {LANG === lang ? 'underline' : ''}">
                {lang.toUpperCase()}
            </a>
        {/snippet}

        {@render lang("de")}
        {@render lang("it")}
        {@render lang("en")}
    </div>
</div>
