<script lang="ts" module>
    const CONTENT = {
        de: {
            title: "Geschichte Salon CreAtiv",
            subtitle: "Unsere Geschichte",
            content_1:
                "Wir sind Evelyn und Anna, das Mutter-Tochter-Duo hinter Salon CreAtiv.\nIch bin Anna und kümmere mich auch um die sozialen Medien von CreAtiv. Gerne möchte ich euch ein bisschen über unserer Geschichte erzählen.\nMeine Mutter Evelyn arbeitet seit über 30 Jahren in der Haar und Makeup Branche. Durch ihre Arbeit in 10 verschiedenen Salons und viele Weiterbildungen in verschiedenen Großstädten, hat sie viel Erfahrung und Wissen gesammelt  und angeeignet.\nSchon als kleines Mädchen fand ich ihre Arbeit sehr spannend und nach meinem Schulabschluss habe ich meine Leidenschaft für den Beruf meiner Mutter entdeckt, die auch zu meiner geworden ist.\n\nUns sind aktuelle Weiterbildungen, Kurse und “Neues” zu erleben sehr wichtig und stehen im Vordergrund. Der tägliche Kontakt mit unseren Kunden gibt uns sehr viel positive Energie und Antrieb.\n\nHeute sind wir stolz darauf, zwei Standorte zu unserem Portofolio zählen zu können. Wir sind überzeugt, dass Styling und ein personalisierter Look das Selbstbewusstsein eines Menschen enorm steigern können und das lieben wir an unserem Beruf: Menschen dabei zu helfen, sich großartig zu fühlen.\n\nWir freuen uns täglich auf euch!",
            content_2:
                "Seit bereits zehn Jahren bieten wir exklusives Brautstyling mit einer persönlichen Note an, was uns an eurem großem Tag besonders wichtig ist. Wir sorgen dafür, dass du dich wohlfühlst und auf deine eigene Art und Weise strahlst.\n\nWir sind gerne für dich da und sorgen mit den letzten Touch-ups für einen unvergesslichen Start in deine Hochzeit.",
            quote: "Wir sind dankbar und freuen uns auf die bevorstehende Zukunft, jede Herausforderung anzunehmen und zu meistern.",
        },
        it: {
            title: "Storia Salon CreAtiv",
            subtitle: "La Nostra Storia",
            content_1:
                "Siamo Evelyn e Anna, il duo madre-figlia dietro il salone Creativ. Io, Anna, sono anche responsabile dei social media di Creativ e vorrei condividere con voi un po’ della nostra storia. Mia madre Evelyn lavora da oltre 30 anni nel settore dei capelli e del trucco. Grazie alla sua esperienza lavorativa in dieci saloni diversi e alle numerose formazioni in grandi città, ha accumulato una vasta conoscenza. Fin da bambina, ho trovato affascinante ciò che faceva e, dopo aver terminato la scuola, ho scoperto di avere una vera passione per questa professione. Così, sono entrata a far parte del team.\n\nPer noi sono fondamentali la formazione continua e i corsi per sperimentare le ultime novità. Il contatto quotidiano con i nostri clienti ci fornisce una grande energia positiva e motivazione. Oggi siamo orgogliose di poter contare due sedi nel nostro portfolio. Siamo convinte che lo styling e un look personalizzato possano aumentare enormemente la fiducia in sé stessi e questo e ciò che amiamo nel nostro lavoro: aiutare le persone a sentirsi fantastiche.\n\nVi aspettiamo ogni giorno con gioia!",
            content_2:
                "Da dieci anni offriamo un servizio esclusivo di styling per spose, con un trucco creato su misura per rendere unico il vostro giorno speciale. Ci assicuriamo che tu ti senta a tuo agio e risplenda a modo tuo.\n\nSiamo qui per te e con gli ultimi ritocchi, ti garantiamo un aspetto indimenticabile per il tuo matrimonio.",
            quote: "Siamo grate e non vediamo l'ora di affrontare e superare ogni sfida che il futuro ci riserva.",
        },
        en: {
            title: "History Salon CreAtiv",
            subtitle: "Our Story",
            content_1:
                "We are Evelyn and Anna, the mother-daughter duo behind CreAtiv Salon.\nI, Anna, am responsible for Salon CreAtiv's social media and would like to share our story with you.\nMy mother Evelyn has been working in the hair and makeup industry for over 30 years. Thanks to her experience in ten different salons and various training sessions in major cities, she has accumulated vast knowledge. Since childhood, I found what she did fascinating, and after finishing school, I discovered a true passion for this profession as well. So, I joined the team.\n\nFor us, continuous improvement through training and courses to experiment with the latest trends are essential. Daily contact with our clients give us great positive energy and motivation.\nToday, we are proud to have two locations in our portfolio. We believe that styling and a personalized look can greatly boost self-confidence, and this is what we love about our work: helping people to feel fantastic about themselves!\n\nWe look forward to welcome you!",
            content_2:
                "For over ten years, we have been offering an exclusive styling service for brides, with individualized makeup to make your special day unique. We ensure that you feel comfortable and shine in your own way.\n\nWe are here for you, and with the final touches, we guarantee an unforgettable look for your wedding.",
            quote: "We are grateful and look forward to facing and overcoming every challenge that the future holds for us.",
        },
    }
</script>

<script lang="ts">
    import { page } from "$app/stores"
    import { detectLang, routes } from "$lib"
    import AlternateLinks from "$lib/elements/AlternateLinks.svelte"
    import Seo from "$lib/elements/Seo.svelte"

    const LANG = $derived(detectLang($page))
    const content = $derived(CONTENT[LANG])
</script>

<AlternateLinks routes={routes.story} />
<Seo pageName={content.subtitle} description={content.content_1} />

<!-- MARK: Title -->
<!-- <div class="bg-white">
    <div class="section">
        <h1 class="text-center">{lang.title}</h1>
    </div>
</div> -->

<!-- MARK: History 1 -->
<div class="bg-white">
    <div class="section stack !gap-20">
        <div class="two-cols w-full max-w-7xl place-items-center">
            <div class="stack mx-auto max-w-xl">
                <h1 class="text-center">{content.subtitle}</h1>
                <p>{content.content_1}</p>
            </div>
            <enhanced:img
                src="$images/story_1.jpeg?w=384;768"
                alt="The team of Salon CreAtiv, Evelyn and Anna"
                class="w-96"
            />
        </div>
    </div>
</div>

<!-- MARK: History 2 -->
<div class="bg-cream">
    <div class="section stack !gap-20">
        <div class="two-cols w-full max-w-7xl place-items-center">
            <div class="stack mx-auto max-w-xl">
                <p>{content.content_2}</p>
            </div>
            <div class="flex justify-center gap-6 overflow-hidden lg:order-first">
                <enhanced:img
                    src="$images/story_2.jpeg?w=200;400"
                    alt="Team member Evelyn styling a woman"
                    class="h-64 w-auto"
                />
                <enhanced:img
                    src="$images/story_3.jpeg?w=200;400"
                    alt="Team member Anna styling a woman"
                    class="h-64 w-auto"
                />
            </div>
        </div>
    </div>
</div>

<!-- MARK: Quote -->
<div class="bg-white">
    <div class="section stack !max-w-4xl !gap-4 !py-24">
        <h2 class="text-center">{content.quote}</h2>
        <p class="text-right">– Evelyn & Anna</p>
    </div>
</div>
