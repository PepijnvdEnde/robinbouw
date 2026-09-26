import emailjs from '@emailjs/browser';
import { useState } from 'react';

const theme = {
    page: "",
    container: "mx-auto grid max-w-6xl gap-10 py-6 px-8",
    eyebrow: "mb-4 text-sm font-bold uppercase text-yellow-500",
    title: "text-4xl font-black leading-tight",
    form: "bg-white px-8 py-4 rounded",
    fieldGroup: "mt-4",
    label: "mb-2 block text-sm font-bold",
    input: "w-full border border-slate-300 px-4 py-3 outline-none transition focus:border-yellow-600 focus:ring-2 focus:ring-yellow-300",
    textarea: "h-36 w-full resize-y border border-slate-300 px-4 py-3 outline-none transition focus:border-yellow-600 focus:ring-2 focus:ring-yellow-300",
    checkbox: "accent-yellow-500 mx-3 border-none rounded-full ",
    checkboxText: "",
    submit: "mt-6 bg-yellow-500 px-5 py-3 font-bold text-slate-950 transition hover:bg-yellow-300",
    status: "text-sm font-bold text-yellow-500 py-2",
};


function QuotationPage() {
    const [status, setStatus] = useState('');

    const sendEmail = (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        setStatus('Offerte wordt verstuurd...');

        emailjs.send(
            'service_m7zoyap',//verander dit naar de email van robinbouw 
            'template_e07wk9u',
            {
                name: e.currentTarget.name.value,
                email: e.currentTarget.email.value,
                message: e.currentTarget.message.value,
                phone: e.currentTarget.phone.value,
                customerType: e.currentTarget.customerType.value
            },
            {
                publicKey: 'GfV7ffWcAvDZhoVkw',
            }
        )
        .then(
            (result) => {
                setStatus('De offerte aanvraag is verstuurd.');
                form.reset();
            },
            (error) => {
                setStatus('Het versturen is niet gelukt. Probeer het opnieuw.');
            }
        );
    };

    return (
        <main class={theme.page}>
            <div class={theme.container}>
                <section>
                    <p class={theme.eyebrow}>Offerte aanvragen</p>
                    <h1 class={theme.title}>Vraag uw offerte aan</h1>
                    <form class={theme.form} onSubmit={sendEmail}>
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
                            <input class={theme.checkbox} value="particulier" id="particulier" name="customerType" type="radio" defaultChecked />
                            <label class={theme.checkboxText} for="particulier">Particulier</label>
                            <input class={theme.checkbox} value="zakelijk" id="zakelijk" name="customerType" type="radio"/>
                            <label class={theme.checkboxText} for="zakelijk">Zakelijk</label>
                        </div>
                        <button class={theme.submit} type="submit">Offerte versturen</button>
                        {status && <p class={theme.status} aria-live="polite">{status}</p>}
                    </form>
                </section>
            </div>
        </main>
    );
}

export default QuotationPage;