<script lang="ts" module>
    const CONTENT = {
        de: {
            contact_us: "Kontaktiere uns",
        },
        it: {
            contact_us: "Contattaci",
        },
        en: {
            contact_us: "Contact us",
        },
    } as const
</script>

<script lang="ts">
    import ButtonLink from "$lib/components/ButtonLink.svelte"
    import envelope_fill from "@timephy/tui-icons-svelte/envelope_fill"
    import { EMAIL, TEL_1 } from "./Footer.svelte"
    import telephone_fill from "@timephy/tui-icons-svelte/telephone_fill"
    import { detectLang } from "$lib/lang"
    import { page } from "$app/stores"

    const LANG = $derived(detectLang($page))
    const content = $derived(CONTENT[LANG])
</script>

<div class="flex gap-3">
    <ButtonLink href="tel:{TEL_1.replaceAll(' ', '')}" type="light" icon={telephone_fill}>
        {content.contact_us}
    </ButtonLink>
    <ButtonLink href="mailto:{EMAIL}" type="light" icon={envelope_fill} class="!px-3" />
</div>
