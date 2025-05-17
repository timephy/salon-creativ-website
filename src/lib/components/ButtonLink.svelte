<script lang="ts">
    import chevron_right from "@timephy/tui-icons-svelte/chevron_right"
    import type { Snippet } from "svelte"
    import { Icon } from "svelte-awesome"
    import type { IconType } from "svelte-awesome/components/Icon.svelte"

    const {
        href,
        children,
        type,
        icon = chevron_right,
        class: CLASS_2 = "",
        viewTransitionName,
    }: {
        href: string
        children?: Snippet
        type: "light" | "transparent"
        icon?: IconType
        class?: string
        viewTransitionName?: string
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

<a
    {href}
    class="flex items-center gap-2.5 rounded-full px-4 py-2 {children ? 'pl-5' : ''} {CLASS} {CLASS_2}"
    style:view-transition-name={viewTransitionName}
>
    {#if children}
        <div style:view-transition-name={viewTransitionName ? `text-${viewTransitionName}` : ""}>
            {@render children()}
        </div>
    {/if}
    <div style:view-transition-name={viewTransitionName ? `icon-${viewTransitionName}` : ""}>
        <Icon data={icon} class="pt-0.5" />
    </div>
</a>

<style>
    ::view-transition-old(*),
    ::view-transition-new(*) {
        height: 100%;
    }
</style>
