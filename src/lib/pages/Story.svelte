<script lang="ts" module>
    const CONTENT = {
        de: {
            title: "Geschichte Salon CreAtiv",
            subtitle: "Unsere Geschichte",
            content_1:
                "Wir sind Evelyn und Anna, das Mutter-Tochter-Duo hinter Salon CreAtiv. Ich bin Anna und kümmere mich auch um die sozialen Medien von CreAtiv. Gerne möchte ich euch ein bisschen über unserer Geschichte erzählen.\n\nMeine Mutter Evelyn arbeitet seit über 30 Jahren in der Haar und Makeup Branche. Durch ihre Arbeit in 10 verschiedenen Salons und viele Weiterbildungen in verschiedenen Großstädten, hat sie viel Erfahrung und Wissen gesammelt  und angeeignet.\nSchon als kleines Mädchen fand ich ihre Arbeit sehr spannend und nach meinem Schulabschluss habe ich meine Leidenschaft für den Beruf meiner Mutter entdeckt, die auch zu meiner geworden ist.",
            content_2:
                "Uns sind aktuelle Weiterbildungen, Kurse und “Neues” zu erleben sehr wichtig und stehen im Vordergrund. Der tägliche Kontakt mit unseren Kunden gibt uns sehr viel positive Energie und Antrieb.\n\nHeute sind wir stolz darauf, zwei Standorte zu unserem Portofolio zählen zu können. Wir sind überzeugt, dass Styling und ein personalisierter Look das Selbstbewusstsein eines Menschen enorm steigern können und das lieben wir an unserem Beruf: Menschen dabei zu helfen, sich großartig zu fühlen.\n\nWir freuen uns täglich auf euch!",
            quote: "Wir sind dankbar und freuen uns auf die bevorstehende Zukunft, jede Herausforderung anzunehmen und zu meistern.",
        },
        it: {
            title: "Storia Salon CreAtiv",
            subtitle: "Nostra Storia",
            content_1:
                "Siamo Evelyn e Anna, il duo madre-figlia dietro il salone CreAtiv. Io, Anna, sono anche responsabile dei social media di CreAtiv e vorrei condividere con voi un po’ della nostra storia.\n\nMia madre Evelyn lavora da oltre 30 anni nel settore dei capelli e del trucco. Grazie alla sua esperienza lavorativa in dieci saloni diversi e alle numerose formazioni in grandi città, ha accumulato una vasta conoscenza. Fin da bambina, ho trovato affascinante ciò che faceva e, dopo aver terminato la scuola, ho scoperto di avere una vera passione per questa professione. Così, sono entrata a far parte del team.",
            content_2:
                "Per noi sono fondamentali la formazione continua e i corsi per sperimentare le ultime novità. Il contatto quotidiano con i nostri clienti ci fornisce una grande energia positiva e motivazione.\n\nOggi siamo orgogliose di poter contare due sedi nel nostro portfolio. Siamo convinte che lo styling e un look personalizzato possano aumentare enormemente la fiducia in sé stessi e questo e ciò che amiamo nel nostro lavoro: aiutare le persone a sentirsi fantastiche.\n\nVi aspettiamo ogni giorno con gioia!",
            quote: "Siamo grate e non vediamo l'ora di affrontare e superare ogni sfida che il futuro ci riserva.",
        },
        en: {
            title: "History Salon CreAtiv",
            subtitle: "Our Story",
            content_1:
                "We are Evelyn and Anna, the mother-daughter duo behind CreAtiv Salon. I, Anna, am responsible for Salon CreAtiv's social media and would like to share our story with you.\n\nMy mother Evelyn has been working in the hair and makeup industry for over 30 years. Thanks to her experience in ten different salons and various training sessions in major cities, she has accumulated vast knowledge. Since childhood, I found what she did fascinating, and after finishing school, I discovered a true passion for this profession as well. So, I joined the team.",
            content_2:
                "For us, continuous improvement through training and courses to experiment with the latest trends are essential. Daily contact with our clients give us great positive energy and motivation.\n\nToday, we are proud to have two locations in our portfolio. We believe that styling and a personalized look can greatly boost self-confidence, and this is what we love about our work: helping people to feel fantastic about themselves!\n\nWe look forward to welcome you!",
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
        <div class="two-cols w-full place-items-center">
            <div class="stack mx-auto max-w-xl">
                <h1 class="text-center">{content.subtitle}</h1>
                <p class="article">{content.content_1}</p>
            </div>
            <enhanced:img
                src="$images/story_1.jpeg?w=384;768"
                alt="The team of Salon CreAtiv, Evelyn and Anna"
                class="max-w-80"
            />
        </div>
    </div>
</div>

<!-- MARK: History 2 -->
<div class="bg-cream">
    <div class="section stack !gap-20">
        <div class="two-cols w-full place-items-center">
            <div class="stack mx-auto max-w-xl">
                <p class="article">{content.content_2}</p>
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
