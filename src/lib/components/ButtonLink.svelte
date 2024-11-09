<script lang="ts">
    import chevron_right from "@timephy/tui-icons-svelte/chevron_right"
    import type { Snippet } from "svelte"
    import { Icon } from "svelte-awesome"

    const {
        href,
        children,
    }: {
        href: string
        children: Snippet
    } = $props()
</script>

<a {href} class="btn-transparent flex items-center gap-2">
    {@render children()}
    <Icon data={chevron_right} class="pt-0.5" />
</a>
