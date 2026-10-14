import { Link } from 'react-router';
import { FaArrowRight } from "react-icons/fa6";

const theme = {
    page: "",
    content: "mx-auto max-w-6xl px-5 py-10",
    eyebrow: "mb-4 text-sm font-bold uppercase text-yellow-500",
    sectionReverse: "grid gap-8 py-12 grid-cols-2",
    sectionTitle: "font-black text-4xl",
    sectionText: "mt-5 max-w-xl text-base leading-8 text-slate-700",
    button: "inline-flex items-center px-5 py-3 font-bold transition bg-yellow-500 hover:bg-yellow-300",
    values: "grid gap-5 grid-cols-2 order-1",
    valueCard: "bg-white p-6 shadow-sm border-2 border-black rounded",
    valueNumber: "text-4xl font-black text-yellow-500",
    valueTitle: "mt-5 text-xl font-bold",
    valueText: "mt-3 leading-7 text-slate-600",
    featuredValueCard: "bg-yellow-500 p-6 rounded shadow-sm mt-10",
    featuredValueNumber: "text-4xl font-black",
    featuredValueText: "mt-3 leading-7",
    workContent: "order-1",
    mapContainer: "min-h-72 overflow-hidden border border-slate-200 bg-white shadow-sm",
    map: "h-72 w-full border-0",
    imageContainer: "flex gap-2 flex-wrap w-full justify-center p-3",
    image: "basis-1/3 bg-blue-100 max-w-80",
    closing: "flex gap-6 py-12 flex-row items-center justify-between ",
    closingTitle: "text-4xl font-black",
    arrow: "ml-3",
};

function AboutUsPage() {
    return (
        <main class={theme.page}>
            <section class={theme.content}>
                <div class={theme.firstSection}>
                    <div>
                        <p class={theme.eyebrow}>Over ons</p>
                        <h2 class={theme.sectionTitle}>Robin Cup</h2>
                    </div>
                    <div>
                        <p class={theme.sectionText}>
                            Ik ben Robin Cup. Een jonge ondernemer. Ik ben graag bezig met het helpen van mensen. Ik heb een bouwkundige achtergrond en combineer dit middels dit bedrijf.
                        </p>
                    </div>
                </div>

                <div class={theme.sectionReverse}>
                    <div class={theme.values}>
                        <div class={theme.valueCard}>
                            <p class={theme.valueNumber}>01</p>
                            <h3 class={theme.valueTitle}>Flexibiliteit</h3>
                            <p class={theme.valueText}>
                                Ik denk graag met u mee en pas mij aan uw wensen en planning aan, van de eerste afspraak tot de uitvoering van de werkzaamheden.
                            </p>
                        </div>
                        <div class={theme.featuredValueCard}>
                            <p class={theme.featuredValueNumber}>02</p>
                            <h3 class={theme.valueTitle}>Klantvriendelijkheid</h3>
                            <p class={theme.featuredValueText}>
                                Ik luister naar uw wensen en zorg voor duidelijke communicatie en een prettige samenwerking.
                            </p>
                        </div>
                    </div>
                    <div class={theme.workContent}>
                        <p class={theme.eyebrow}>Over het bedrijf</p>
                        <h2 class={theme.sectionTitle}>RobinBouw</h2>
                        <p class={theme.sectionText}>Beschijving</p>
                    </div>
                </div>

                <div>
                    <div>
                        <p class={theme.eyebrow}>Foto's</p>
                        <h2 class={theme.sectionTitle}>Titel</h2>
                        <div class={theme.imageContainer}>
                            <img src="https://placehold.co/1920x1080" class={theme.image} alt="Foto van het project" />
                            <img src="https://placehold.co/1920x1080" class={theme.image} alt="Foto van het project" />
                            <img src="https://placehold.co/1920x1080" class={theme.image} alt="Foto van het project" />
                            <img src="https://placehold.co/1920x1080" class={theme.image} alt="Foto van het project" />
                            <img src="https://placehold.co/1920x1080" class={theme.image} alt="Foto van het project" />
                            <img src="https://placehold.co/1920x1080" class={theme.image} alt="Foto van het project" />

                        </div>
                    </div>
                </div>

                <div class={theme.sectionReverse}>
                     <div class={theme.mapContainer}>
                        <iframe class={theme.map} 
                            title="Locatie van Robin Bouw in Venray" 
                            src="https://www.google.com/maps?q=Nassauplein+13,+Venray&z=14&output=embed" 
                            loading="lazy" 
                            referrerpolicy="no-referrer-when-downgrade"></iframe>
                    </div>
                    <div>
                        <p class={theme.eyebrow}>Regio</p>
                        <h2 class={theme.sectionTitle}>Titel</h2>
                        <p class={theme.sectionText}>Beshrijving</p>
                    </div>
                   
                </div>

                <div class={theme.closing}>
                    <div>
                        <p class={theme.eyebrow}>Samen bouwen?</p>
                        <h2 class={theme.closingTitle}>Vertel ons over uw plan.</h2>
                    </div>
                    <Link to="/offerte" class={theme.button}>Vraag een offerte aan <span class={theme.arrow} aria-hidden="true"><FaArrowRight /></span></Link>
                </div>
            </section>
        </main>
    );
}

export default AboutUsPage;
