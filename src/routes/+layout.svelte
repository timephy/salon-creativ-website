<script lang="ts">
    import "../app.css"

    import Footer from "#lib/elements/Footer.svelte"
    import NavBar from "#lib/elements/NavBar.svelte"
    import type { Snippet } from "svelte"
    import { onNavigate } from "$app/navigation"

    const {
        children,
    }: {
        children: Snippet
    } = $props()

    onNavigate((navigation) => {
        if (!document.startViewTransition) return

        return new Promise((resolve) => {
            document.startViewTransition(async () => {
                resolve()
                await navigation.complete
            })
        })
    })
</script>

<main class="flex min-h-full flex-col pt-16">
    <NavBar class="fixed top-0 right-0 left-0" />
    <!-- NOTE: min-h set to make Footer visible less on short pages like the error page -->
    <div class="flex min-h-[70vh] grow flex-col bg-white">
        {@render children()}
    </div>
    <Footer />
</main>
