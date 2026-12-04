<script lang="ts" module>
    type Location = {
        title: string
        subtitle1: string
        content1: string
        subtitle2: string
        content2: string
    }
    type Contact = {
        title: string
    }

    const CONTENT = {
        de: {
            seis: {
                title: "Seis",
                subtitle1: "Öffnungszeiten",
                content1:
                    "Mittwoch: 08:00 - 17:00\nDonnerstag: 08:00 - 17:00\nFreitag: 08:00 - 17:00\nSamstag: 08:00 - 16:00",
                subtitle2: "Standort",
                content2: "Seis, Laurinstraße 8",
            },
            verdings: {
                title: "Verdings",
                subtitle1: "Öffnungszeiten",
                content1: "Dienstag: 13:00 - 20:00\nDonnerstag: 08:00 - 16:00\n\n\n", // NOTE: newlines here for spacing (matches the line count of the other location)
                subtitle2: "Standort",
                content2: "Klausen, Verdings 76",
            },
            contact: {
                title: "Kontakt",
            },
        },
        it: {
            seis: {
                title: "Siusi",
                subtitle1: "Orari",
                content1:
                    "Mercoledì: 08:00 - 17:00\nGiovedì: 08:00 - 17:00\nVenerdì: 08:00 - 17:00\nSabato: 08:00 - 16:00",
                subtitle2: "Posizione",
                content2: "Siusi, Via Laurin 8",
            },
            verdings: {
                title: "Verdings",
                subtitle1: "Orari",
                content1: "Martedì: 13:00 - 20:00\nGiovedì: 08:00 - 16:00\n\n\n", // NOTE: newlines here for spacing (matches the line count of the other location)
                subtitle2: "Posizione",
                content2: "Chiusa, Verdings 76",
            },
            contact: {
                title: "Contatto",
            },
        },
        en: {
            seis: {
                title: "Seis",
                subtitle1: "Opening Hours",
                content1:
                    "Wednesday: 08:00 - 17:00\nThursday: 08:00 - 17:00\nFriday: 08:00 - 17:00\nSaturday: 08:00 - 16:00",
                subtitle2: "Location",
                content2: "Seis, Laurinstraße 8",
            },
            verdings: {
                title: "Verdings",
                subtitle1: "Opening Hours",
                content1: "Tuesday: 13:00 - 20:00\nThursday: 08:00 - 16:00\n\n\n", // NOTE: newlines here for spacing (matches the line count of the other location)
                subtitle2: "Location",
                content2: "Klausen, Verdings 76",
            },
            contact: {
                title: "Contact",
            },
        },
    } as const

    export const EMAIL = "salon.creativinfo@gmail.com"
    export const TEL_1 = "+39 371 6512129"
    export const TEL_2 = "0472 855029"
</script>

<script lang="ts">
    import { page } from "$app/state"
    import LogoFull from "#lib/components/LogoFull.svelte"

    import { detectLang } from "#lib/lang.ts"

    import facebook from "@timephy/tui-icons-svelte/facebook"
    import instagram from "@timephy/tui-icons-svelte/instagram"
    import { Icon } from "svelte-awesome"

    const LANG = $derived(detectLang(page))
    const content = $derived(CONTENT[LANG])
</script>

<div id="Footer" class="bg-cream">
    <div class="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-8 py-24 md:grid-cols-3 md:gap-12 md:px-16">
        {@render location(
            content.seis,
            // "https://maps.app.goo.gl/zGq1r38PGALVQsEF9",
            "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2738.5754974245406!2d11.569726713498099!3d46.65489797099793!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x477873544c2ae957%3A0xef573bad878adc9d!2sSalon%20Creativ!5e0!3m2!1sen!2sit!4v1731076623200!5m2!1sen!2sit",
        )}
        {@render contact(content.contact)}
        {@render location(
            content.verdings,
            // "https://maps.app.goo.gl/hwktjTSk6gb5J6Gs9",
            "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2738.5754974245406!2d11.569726713498099!3d46.65489797099793!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47780edae67b56fd%3A0xa9c0575aeac59f6d!2sSalon%20Creativ!5e0!3m2!1sen!2sit!4v1731076358146!5m2!1sen!2sit",
        )}
        <div class="md:hidden">{@render note()}</div>
    </div>
</div>

{#snippet note(CLASS?: string)}
    <div class="col {CLASS}">
        <LogoFull class="mb-1 h-20 fill-black md:h-24" />
        <p class="text-xs">Copyright © {new Date().getFullYear()} Salon CreAtiv</p>
    </div>
{/snippet}

{#snippet location(location: Location, mapSrc: string)}
    <div class="col">
        <h2>{location.title}</h2>
        <div class="col !gap-4">
            <p class="text-xl font-medium">{location.subtitle1}</p>
            <p>{location.content1}</p>
        </div>
        <div class="col !gap-4">
            <p class="text-xl font-medium">{location.subtitle2}</p>
            <p>{location.content2}</p>
        </div>
        <div class="h-2"></div>
        <iframe
            src={mapSrc}
            class="h-[200px] w-[300px] max-w-full bg-neutral-300"
            allowfullscreen={false}
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            title={`${location.title} Map`}
        ></iframe>
    </div>
{/snippet}

{#snippet contact(contact: Contact)}
    <!-- NOTE: reorder for mobile -->
    <div class="col order-first md:order-none">
        <h2>{contact.title}</h2>
        <div class="flex flex-col">
            <a href="tel:{TEL_1.replaceAll(' ', '')}">{TEL_1}</a>
            <a href="tel:{TEL_2.replaceAll(' ', '')}">{TEL_2}</a>
            <p>&nbsp;</p>
            <a href="mailto:{EMAIL}">{EMAIL}</a>
        </div>
        <div class="flex gap-2">
            <a
                href="https://www.instagram.com/salon.creativ.bz"
                target="_blank"
                rel="noopener noreferrer"
                class="p-1"
                aria-label="Instagram"
            >
                <Icon data={instagram} class="size-5" />
            </a>
            <a
                href="https://www.facebook.com/SalonCreativVerdings"
                target="_blank"
                rel="noopener noreferrer"
                class="p-1"
                aria-label="Facebook"
            >
                <Icon data={facebook} class="size-5" />
            </a>
        </div>
        <div class="hidden pt-28 md:block">
            {@render note()}
        </div>
    </div>
{/snippet}

<style lang="postcss">
    @reference "../../app.css";

    .col {
        @apply flex flex-col items-center gap-6 text-center whitespace-pre;
    }
    a {
        @apply underline underline-offset-2;
    }
</style>
