<script lang="ts">
    import { base } from "$app/paths"
    import { page } from "$app/stores"
    import { detectLang, detectRoute, routes, type Lang } from "$lib"

    const {
        class: CLASS,
    }: {
        class?: string
    } = $props()

    const LANG = $derived(detectLang($page))
    const ROUTE = $derived(detectRoute($page))
</script>

<div class="flex h-16 items-center justify-between gap-8 bg-cream px-8 md:px-16 {CLASS}">
    <div class="flex shrink-0 items-center">
        <a href="{base}{routes['home'][LANG]}" aria-label="Home">
            <img src="{base}/images/logo.png" alt="" class="h-10 object-contain" />
        </a>
    </div>
    <div class="flex justify-end gap-6 text-sm">
        {#snippet lang(lang: Lang)}
            <a href="{base}{routes[ROUTE][lang]}" class="underline-offset-8 {LANG === lang ? 'underline' : ''}">
                {lang.toUpperCase()}
            </a>
        {/snippet}

        {@render lang("de")}
        {@render lang("it")}
        {@render lang("en")}
    </div>
</div>
