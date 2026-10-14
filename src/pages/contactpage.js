import emailjs from '@emailjs/browser';
import { useState } from 'react';

const theme = {
    page: "",
    container: "mx-auto grid max-w-6xl gap-10 py-6 grid-cols-2 px-8 ",
    eyebrow: "mb-4 text-sm font-bold uppercase text-yellow-500",
    title: "text-4xl font-black leading-tight",
    intro: "mt-5 max-w-xl text-lg leading-8",
    details: "mt-10 border-t border-slate-200 pt-1",
    detail: "border-b border-slate-200 pb-2",
    detailLabel: "text-sm font-bold uppercase text-yellow-500 mt-2",
    detailValue: "mt-1 text-lg",
    form: "bg-white p-6 shadow-sm rounded",
    formTitle: "text-2xl font-black",
    fieldGroup: "mt-5",
    label: "mb-2 block text-sm font-bold",
    input: "w-full border border-slate-300 px-4 py-3 outline-none transition focus:border-yellow-600 focus:ring-2 focus:ring-yellow-200",
    textarea: "h-36 w-full resize-y border border-slate-300 px-4 py-3 outline-none transition focus:border-yellow-600 focus:ring-2 focus:ring-yellow-200",
    submit: "mt-6 bg-yellow-500 px-5 py-3 font-bold text-slate-950 transition hover:bg-yellow-300",
    status: "mt-4 text-sm font-bold",
};

function ContactPage() {
    const [status, setStatus] = useState('');

    const sendEmail = (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        setStatus('Bericht wordt verstuurd...');

        emailjs.send(
            'service_m7zoyap',
            'template_x61168r',
            {
                from_name: e.currentTarget.from_name.value,
                from_email: e.currentTarget.from_email.value,
                html_message: e.currentTarget.html_message.value,
            },
            {
                publicKey: 'GfV7ffWcAvDZhoVkw',
            }
        )
        .then(
            (result) => {
                setStatus('Je bericht is verstuurd. We nemen zo snel mogelijk contact met je op.');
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
                    <p class={theme.eyebrow}>Contact</p>
                    <h1 class={theme.title}>Titel</h1>
                    <p class={theme.intro}>
                        Beschijving
                    </p>
                    <div class={theme.details}>
                        <div class={theme.detail}>
                            <p class={theme.detailLabel}>Adres</p>
                            <p class={theme.detailValue}>Nassauplein 13, Venray</p>
            
                            <p class={theme.detailLabel}>Telefoon nummer</p>
                            <p class={theme.detailValue}>+31 6 12345678</p>
                      
                            <p class={theme.detailLabel}>Email</p>
                            <p class={theme.detailValue}>Info@robinbouw.nl</p>

                            <p class={theme.detailLabel}>KvK nummer</p>
                            <p class={theme.detailValue}>42016183</p>
                     
                            <p class={theme.detailLabel}>IBan nummer</p>
                            <p class={theme.detailValue}>123456789</p>
                        </div>
                    </div>
                </section>

                <form class={theme.form}
                    onSubmit={sendEmail}>
                    <h2 class={theme.formTitle}>Stuur een bericht</h2>
                    <div class={theme.fieldGroup}>
                        <label class={theme.label} for="name">Naam</label>
                        <input class={theme.input} id="name" name="from_name" type="text" required />
                    </div>
                    <div class={theme.fieldGroup}>
                        <label class={theme.label} for="email">E-mailadres</label>
                        <input class={theme.input} id="email" name="from_email" type="email" required />
                    </div>
                    <div class={theme.fieldGroup}>
                        <label class={theme.label} for="message">Bericht</label>
                        <textarea class={theme.textarea} id="message" name="html_message" required></textarea>
                    </div>
                    <input type="hidden" name="_subject" value="Nieuw contactbericht via Robin Bouw" />
                    <button class={theme.submit} type="submit">Bericht versturen</button>
                    {status && <p class={theme.status} aria-live="polite">{status}</p>}
                </form>
            </div>
        </main>
    );
}

export default ContactPage;