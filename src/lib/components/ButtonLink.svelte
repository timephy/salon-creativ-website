<script lang="ts">
    import chevron_right from "@timephy/tui-icons-svelte/chevron_right"
    import type { Snippet } from "svelte"
    import { Icon } from "svelte-awesome"

    const {
        href,
        children,
        type,
    }: {
        href: string
        children: Snippet
        type: "light" | "transparent"
    } = $props()

    const CLASS = $derived.by(() => {
        switch (type) {
            case "light":
                return "bg-white/80 text-black backdrop-blur-md hover:bg-neutral-200 active:bg-neutral-400"
            case "transparent":
                return "hover:bg-black hover:text-white"
        }
    })
</script>

<a {href} class="flex items-center gap-2 rounded-full py-2 pl-5 pr-3 {CLASS}">
    {@render children()}
    <Icon data={chevron_right} class="pt-0.5" />
</a>
