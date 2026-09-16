function ProjectCard({projectName, projectDescription, image}) {
    return (
    <div class="border-2 border-black rounded p-2">
        <div class="top-1 h-min w-full shrink">
            <p class="text-lg font-bold mx-5">{projectName}</p>
        </div>
        <div class="flex w-full h-ful ">
            <div class="place-content-center overflow-hidden w-1/2 p-2 h-80">
              <img src={image} class="h-full block object-contain" alt="Voorbeeld van een project" />
            </div>
            <div class=" w-1/2 p-3">
                <p class="text-lg font-bold">Beshrijving</p>
                <p>{projectDescription}</p>
            </div>
        </div>
    </div>
    );
}

export default ProjectCard;