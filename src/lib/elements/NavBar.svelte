<script lang="ts">
    import { base } from "$app/paths"
    import { page } from "$app/stores"
    import { detectLang, detectRoute, routes, type Lang } from "$lib"
    import LogoText from "$lib/components/LogoText.svelte"

    const {
        class: CLASS,
    }: {
        class?: string
    } = $props()

    const LANG = $derived(detectLang($page))
    const ROUTE = $derived(detectRoute($page))
</script>

<div
    id="NavBar"
    class="z-50 flex h-16 items-center justify-between gap-8 border-b-[0.5px] border-neutral-300 bg-cream/75 px-8 backdrop-blur-md md:px-16 {CLASS}"
>
    <div class="flex shrink-0 items-center">
        <a href="{base}{routes['home'][LANG]}" aria-label="Home">
            <h1 class="hidden">Salon CreAtiv</h1>
            <LogoText class="h-9 fill-black md:h-10" />
        </a>
    </div>
    <div class="flex justify-end gap-1 text-sm md:gap-2">
        {#snippet lang(lang: Lang)}
            <a href="{base}{routes[ROUTE][lang]}" class="p-2 underline-offset-8 {LANG === lang ? 'underline' : ''}">
                {lang.toUpperCase()}
            </a>
        {/snippet}

        {@render lang("de")}
        {@render lang("it")}
        {@render lang("en")}
    </div>
</div>

<style>
    #NavBar {
        view-transition-name: navbar;
    }
</style>
