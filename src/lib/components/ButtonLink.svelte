<script lang="ts">
    import chevron_right from "@timephy/tui-icons-svelte/chevron_right"
    import type { Snippet } from "svelte"
    import { Icon } from "svelte-awesome"

    const {
        href,
        children,
        class: CLASS,
    }: {
        href: string
        children: Snippet
        class?: string
    } = $props()
</script>

<a {href} class="flex items-center gap-2 {CLASS}">
    {@render children()}
    <Icon data={chevron_right} class="pt-0.5" />
</a>
