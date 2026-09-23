const theme = {
    page: "bg-stone-50 text-slate-900",
    container: "mx-auto grid max-w-6xl gap-10 py-12 px-8",
    eyebrow: "mb-4 text-sm font-bold uppercase text-yellow-400",
    title: "text-4xl font-black leading-tight sm:text-5xl",
    intro: "mt-5 max-w-xl text-lg leading-8 text-slate-600",
    details: "mt-10 border-t border-slate-200 pt-6",
    detail: "border-b border-slate-200 py-4",
    detailLabel: "text-sm font-bold uppercase text-slate-500",
    detailValue: "mt-1 text-lg",
    form: "bg-white p-6 shadow-sm sm:p-8",
    formTitle: "text-2xl font-black",
    fieldGroup: "mt-5",
    label: "mb-2 block text-sm font-bold",
    input: "w-full border border-slate-300 px-4 py-3 outline-none transition focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200",
    textarea: "h-36 w-full resize-y border border-slate-300 px-4 py-3 outline-none transition focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200",
    checkbox: "accent-yellow-400 mx-3 border-none ring-4 ring-yellow-400 rounded-full ",
    checkboxText: "",
    submit: "mt-6 bg-yellow-400 px-5 py-3 font-bold text-slate-950 transition hover:bg-yellow-300",
};


function QuotationPage() {
    return (
        <main class={theme.page}>
            <div class={theme.container}>
                <section>
                    <p class={theme.eyebrow}>Offerte aanvragen</p>
                    <h1 class={theme.title}>Vraag uw offerte aan</h1>
                    <form class={theme.form}>
                        <div class={theme.fieldGroup}>
                            <label class={theme.label} for="name">Wat is uw naam?</label>
                            <input class={theme.input} id="name" name="name" type="text" placeholder="Naam" required />
                        </div>
                        <div class={theme.fieldGroup}>
                            <label class={theme.label} for="email">Wat is uw e-mailadres?</label>
                            <input class={theme.input} id="email" name="email" type="email" placeholder="persoon@mail.com" required />
                        </div>
                        <div class={theme.fieldGroup}>
                            <label class={theme.label} for="phone">Wat is uw telefoonnummer?</label>
                            <input class={theme.input} id="phone" name="phone" type="tel" placeholder="+31 6 12345678" required />
                        </div>
                        <div class={theme.fieldGroup}>
                            <label class={theme.label} for="message">Bericht</label>
                            <textarea class={theme.textarea} id="message" name="message" required></textarea>
                        </div>
                        <div class={theme.fieldGroup}>
                            <input class={theme.checkbox} id="individual" name="customerType" type="radio" defaultChecked />
                            <label class={theme.checkboxText} for="individual">Particulier</label>
                            <input class={theme.checkbox} id="business" name="customerType" type="radio"/>
                            <label class={theme.checkboxText} for="business">Zakelijk</label>
                        </div>
                        <button class={theme.submit} type="submit">Offerte versturen</button>
                    </form>
                </section>
            </div>
        </main>
    );
}

export default QuotationPage;