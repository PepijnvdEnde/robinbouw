const theme = {
    projectCard: "border-2 border-black rounded p-2",
    projectTitle: "top-1 h-min w-full shrink",
    title:"text-lg font-bold mx-5",
    projectInfoContainer: "flex w-full h-ful",
    projectImageContainer: "place-content-center overflow-hidden w-1/2 p-2 h-80",
    projectImage: "h-full block object-contain",
    projectDescription: "w-1/2 p-3",
    projectDescriptionText: "text-lg font-bold"
};

function ProjectCard({projectName, projectDescription, image}) {
    return (
        <div class={theme.projectCard}>
            <div class={theme.projectTitle}>
                <p class={theme.title}>{projectName}</p>
            </div>
            <div class={theme.projectInfoContainer}>
                <div class={theme.projectImageContainer}>
                    <img src={image} class={theme.projectImage} alt="Foto van het project" />
                </div>
                <div class={theme.projectDescription}>
                    <p class={theme.projectDescriptionText}>Beshrijving</p>
                    <p>{projectDescription}</p>
                s</div>
            </div>
        </div>
        );
}

export default ProjectCard;