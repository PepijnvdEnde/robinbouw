const theme = {
    page: "",
    content: "mx-auto max-w-6xl px-5 py-10 ",
    title: "font-black text-4xl",
    text: ""
}

function TermsAndConditionsPage() {
    return (
        <div class={theme.page}>
            <div class={theme.content}>
                <p class={theme.title}>Algemene voorwaarden</p>
                <p class={theme.text}>Wij verkopen al je data en je moet all je persoonlijke gegevens doorgeven.</p>
            </div>
        </div>
    );
}

export default TermsAndConditionsPage;