const theme = {
    page: "",
    container: "mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 lg:grid-cols-2 lg:px-10 lg:py-20",
    eyebrow: "mb-4 text-sm font-bold uppercase text-yellow-400",
    title: "text-4xl font-black leading-tight ",
    intro: "mt-5 max-w-xl text-lg leading-8 ",
    details: "mt-10 border-t border-slate-200 pt-1",
    detail: "border-b border-slate-200 pb-2",
    detailLabel: "text-sm font-bold uppercase text-yellow-400 mt-2",
    detailValue: "mt-1 text-lg",
    form: "bg-white p-6 shadow-sm sm:p-8",
    formTitle: "text-2xl font-black",
    fieldGroup: "mt-5",
    label: "mb-2 block text-sm font-bold",
    input: "w-full border border-slate-300 px-4 py-3 outline-none transition focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200",
    textarea: "h-36 w-full resize-y border border-slate-300 px-4 py-3 outline-none transition focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200",
    submit: "mt-6 bg-yellow-400 px-5 py-3 font-bold text-slate-950 transition hover:bg-yellow-300",
};

function ContactPage() {
    return (
        <main class={theme.page}>
            <div class={theme.container}>
                <section>
                    <p class={theme.eyebrow}>Contact</p>
                    <h1 class={theme.title}>Samen aan de slag?</h1>
                    <p class={theme.intro}>
                        Beschijving
                    </p>

                    <div class={theme.details}>
                        <div class={theme.detail}>
                            <p class={theme.detailLabel}>Adres</p>
                            <p class={theme.detailValue}>Nassauplein 13, Venray</p>
            
                            <p class={theme.detailLabel}>Telefoon nummer</p>
                            <p class={theme.detailValue}>+31 6 12345678</p>
                      
                            <p class={theme.detailLabel}>KvK nummer</p>
                            <p class={theme.detailValue}>123456789</p>
                     
                            <p class={theme.detailLabel}>IBan nummer</p>
                            <p class={theme.detailValue}>123456789</p>
                        </div>
                        <div class={theme.detail}>
                            <p class={theme.detailLabel}>Bereikbaar</p>
                            <p class={theme.detailValue}>Maandag t/m vrijdag</p>
                        </div>
                    </div>
                </section>

                <form class={theme.form}>
                    <h2 class={theme.formTitle}>Stuur een bericht</h2>
                    <div class={theme.fieldGroup}>
                        <label class={theme.label} for="name">Naam</label>
                        <input class={theme.input} id="name" name="name" type="text" required />
                    </div>
                    <div class={theme.fieldGroup}>
                        <label class={theme.label} for="email">E-mailadres</label>
                        <input class={theme.input} id="email" name="email" type="email" required />
                    </div>
                    <div class={theme.fieldGroup}>
                        <label class={theme.label} for="message">Bericht</label>
                        <textarea class={theme.textarea} id="message" name="message" required></textarea>
                    </div>
                    <button class={theme.submit} type="submit">Bericht versturen</button>
                </form>
            </div>
        </main>
    );
}

export default ContactPage;