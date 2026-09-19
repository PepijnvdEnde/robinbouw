const theme = {
    container: "grid w-full mt-4",
    textContainer: "w-4/5 grid place-self-center",
    header: "text-lg font-bold",
    image: "w-full",
    introContainer: "grid grid-cols-2", 
    introText: "ml-20"
};


function AboutUsPage() {
    return (
        <div class={theme.container}>
            <div class={theme.textContainer}>
                <p class={theme.header}>Over ons</p>
                <div class={theme.introContainer}>
                    <img src="https://placehold.co/1920x1080" class={theme.image} alt="Foto van het project" />
                    <p class={theme.introText}>beschijving van jezelf.</p>
                </div>
            </div>
        </div>
    );
}

export default AboutUsPage;
