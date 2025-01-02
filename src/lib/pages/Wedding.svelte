<script lang="ts" module>
    const CONTENT = {
        de: {
            title: "Brautstyling Südtirol Dolomiten",
            general:
                "Dein Hochzeitstag ist nicht mehr weit entfernt und du möchtest ihn ohne Stress und Hektik erleben, mit einem sicheren und guten Gefühl. Gemeinsam schaffen wir dein individuelles Styling, welches deine Persönlichkeit und Schönheit hervorheben und den perfekten Look zu kreieren, welcher dich wiederspiegelt. Mit Liebe zum Detail und einem Hauch von Magie sorgen wir dafür, dass du dich an deinem Hochzeitstag rundum wohl, schön und ganz du fühlst.",
            services: {
                title: "Unsere Leistungen",
                subtitle: "Diese Dienste bieten wir an.",
                step_1_title: "1. Individuelle Beratung",
                step_1_content:
                    "In einem persönlichen Beratungsgespräch, nehmen wir uns für dich zeit, dich kennenzulernen und deine Wünsche in Taten umzusetzen. Gemeinsam kreieren wir deinen Traumlook.",
                step_2_title: "2. ⁠Probestyling",
                step_2_content:
                    "Vor deinem großen Tag, laden wir dich herzlich zu deinem ganz persönlichen Probetermin ein. Wir werden verschiedene Varianten deiner Traumfrisur und deinen gewünschten Makeups testen, um sicherzustellen, dass du dich an deinem besonderen Tag in deiner Haut ganz du selbst fühlst.",
                step_3_title: "3. ⁠Vor-Ort-Service",
                step_3_content:
                    "Wir kommen gerne an deinem Hochzeitstag zu dir, ob zu Hause, ins Hotel oder zur Hochzeitslocation um dich zu stylen.",
            },
            looks: {
                title: "Looks-Übersicht",
                subtitle:
                    "Ein kleiner Überblick über verschiedene Hochzeitsfrisuren, die jedem Stil und Geschmack gerecht werden. Ob klassisch, romantisch, modern oder extravagant – wir machen deinen Traumlook wahr.",
                look_1_title: "Klassisch Elegant",
                look_1_content:
                    "Dieser Look ist für Bräute, die das zeitlose Lieben. Die Frisuren können aus minimalistischen Chignons, eleganten Knoten, sowie aus zartem Wellenreiter bestehen.",
                look_2_title: "Glamourös Extravagant",
                look_3_title: "Romantisch Boho",
            },
            social_proof: {
                title: "Unsere Erfahrung",
                content:
                    "Seit bereits zehn Jahren bieten wir exklusives Brautstyling mit einer persönlichen Note an, was uns an eurem großem Tag besonders wichtig ist. Wir sorgen dafür, dass du dich wohlfühlst und auf deine eigene Art und Weise strahlst.",
                // content:
                //     "Seit bereits zehn Jahren bieten wir exklusives Brautstyling mit einer persönlichen Note an, was uns an eurem großem Tag besonders wichtig ist. Wir sorgen dafür, dass du dich wohlfühlst und auf deine eigene Art und Weise strahlst.\n\nWir sind gerne für dich da und sorgen mit den letzten Touch-ups für einen unvergesslichen Start in deine Hochzeit.",
            },
            book: {
                title: "Termin vereinbaren",
                subtitle:
                    "Lasse dich von uns für deinen besonderen Tag verwöhnen. Kontaktiere uns noch heute, um deinen termin zu sichern und lasse uns gemeinsam deinen Traumlook gestalten.",
            },
        },
        it: {
            title: "Braut Styling Hochzeit IT",
            general: "General",
            social_proof: {
                title: "TODO",
                content:
                    "Da dieci anni offriamo un servizio esclusivo di styling per spose, con un trucco creato su misura per rendere unico il vostro giorno speciale. Ci assicuriamo che tu ti senta a tuo agio e risplenda a modo tuo.\n\nSiamo qui per te e con gli ultimi ritocchi, ti garantiamo un aspetto indimenticabile per il tuo matrimonio.",
            },
        },
        en: {
            title: "Braut Styling Hochzeit EN",
            general: "General",
            social_proof: {
                title: "TODO",
                content:
                    "For over ten years, we have been offering an exclusive styling service for brides, with individualized makeup to make your special day unique. We ensure that you feel comfortable and shine in your own way.\n\nWe are here for you, and with the final touches, we guarantee an unforgettable look for your wedding.",
            },
        },
    }
</script>

<script lang="ts">
    import { page } from "$app/stores"
    import { detectLang, routes } from "$lib"
    import AlternateLinks from "$lib/elements/AlternateLinks.svelte"
    import ContactDial from "$lib/elements/ContactDial.svelte"
    import Seo from "$lib/elements/Seo.svelte"
    import { galleryImagesSmall_wedding } from "./Gallery.svelte"

    const LANG = $derived(detectLang($page))
    const content = $derived(CONTENT[LANG])
</script>

<AlternateLinks routes={routes.wedding} />
<Seo pageName={content.title} description={"TODO"} />

<!-- MARK: General -->
<div class="bg-white">
    <div class="section stack !gap-20">
        <div class="two-cols w-full max-w-7xl place-items-center">
            <div class="stack mx-auto max-w-xl">
                <h1 class="text-center">{content.title}</h1>
                <p class="article">{content.general}</p>
            </div>
            <enhanced:img
                src="$images/wedding_2.jpeg?w=288;576"
                alt="The hairstyle of a woman in a wedding dress from the side"
                class="max-w-80"
            />
        </div>
    </div>
</div>

<!-- MARK: Services -->
<div class="bg-cream">
    <div class="section stack gap-16">
        <div class="stack gap-4 text-center">
            <h1>{content.services.title}</h1>
            <p class="text-lg">{content.services.subtitle}</p>
        </div>
        <div class="three-cols w-full">
            <div class="flex flex-col gap-6">
                <h2 class="text-center">{content.services.step_1_title}</h2>
                <p class="article">{content.services.step_1_content}</p>
            </div>
            <div class="flex flex-col gap-6">
                <h2 class="text-center">{content.services.step_2_title}</h2>
                <p class="article">{content.services.step_2_content}</p>
            </div>
            <div class="flex flex-col gap-6">
                <h2 class="text-center">{content.services.step_3_title}</h2>
                <p class="article">{content.services.step_3_content}</p>
            </div>
        </div>
    </div>
</div>

<!-- MARK: Looks -->
<div class="bg-white">
    <div class="section stack gap-16">
        <div class="stack gap-4 text-center">
            <h1>{content.looks.title}</h1>
            <p class="text-lg">{content.looks.subtitle}</p>
        </div>
        <div class="grid grid-cols-1 items-start gap-4 sm:grid-cols-3 sm:gap-8">
            <div class="stack grow gap-2 text-center">
                <enhanced:img
                    src="$images/wedding/elegant.jpeg?w=300;600"
                    alt="A haircut in progress"
                    class="mb-4 aspect-[3/4] object-cover"
                />
                <h3>{content.looks.look_1_title}</h3>
                <p class="text-sm sm:text-base">
                    {content.looks.look_1_content}
                </p>
            </div>
            <div class="stack grow gap-2 text-center">
                <enhanced:img
                    src="$images/wedding/glamorous.jpeg?w=300;600"
                    alt="A color palette of hair colors"
                    class="mb-4 aspect-[3/4] object-cover"
                />
                <h3>{content.looks.look_2_title}</h3>
                <p class="text-sm sm:text-base">
                    {content.looks.look_2_title}
                </p>
            </div>
            <div class="stack grow gap-2 text-center">
                <enhanced:img
                    src="$images/wedding/boho.jpeg?w=300;600"
                    alt="Hair styling in progress"
                    class="mb-4 aspect-[3/4] object-cover"
                />
                <h3>{content.looks.look_3_title}</h3>
                <p class="text-sm sm:text-base">
                    {content.looks.look_3_title}
                </p>
            </div>
        </div>
    </div>
</div>

<!-- MARK: Termin -->
<div class="bg-cream">
    <div class="section two-cols gap-16">
        <div class="flex flex-col items-center gap-4 text-center">
            <h2>{content.book.title}</h2>
            <p class="text-lg">{content.book.subtitle}</p>
            <ContactDial />
        </div>
        <div class="flex flex-col items-center gap-4 text-center">
            <h2>{content.social_proof.title}</h2>
            <p class="text-lg">{content.social_proof.content}</p>
        </div>
    </div>
</div>

<!-- MARK: Gallery -->
<div class="stack items-center overflow-hidden bg-white py-16">
    <div
        class="scrollbar-hide flex h-72 w-full snap-x snap-mandatory items-center gap-8 overflow-x-scroll overscroll-x-contain px-8 md:px-16"
    >
        {#each Object.values(galleryImagesSmall_wedding) as src}
            <!-- NOTE: w-full to grow to full width, max-w to show images beside on mobile, max-h to not grow past parent -->
            <enhanced:img {src} alt="" class="max-h-full w-full max-w-[85%] snap-center" />
        {/each}
    </div>
</div>
