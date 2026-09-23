import { useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import ProjectCard from "./projectcard";

const theme = {
    grid: "grid",
    cardContainer: "w-3/5 my-8 flex place-self-center flex-col items-center",
    card: "w-full flex flex-row place-content-center items-center overflow-hidden",
    indicators: "flex gap-2 mt-4",
    projectButton: "self-center mx-3 border-2 border-yellow-500 rounded-full p-4 disabled:opacity-50"
};

function CardDisplay(){
    const projects = [
        <ProjectCard projectName="Project 1" 
            image="https://placehold.co/1920x1080" 
            projectDescription="Korte Beshrijving van het project, hier wordt in grote lijnen gezet wat het project is en wat het interessant maakt."  />,
        <ProjectCard projectName="Project 2" 
            image="https://placehold.co/1920x1080" 
            projectDescription="Korte Beshrijving van het project, hier wordt in grote lijnen gezet wat het project is en wat het interessant maakt."  />,
        <ProjectCard projectName="Project 3" 
            image="https://placehold.co/1920x1080" 
            projectDescription="Korte Beshrijving van het project, hier wordt in grote lijnen gezet wat het project is en wat het interessant maakt."  />
    ];
  
    const [projectIndex, setProjectIndex] = useState(0);
    const [slideDirection, setSlideDirection] = useState("right");

    const showPreviousProject = () => {
        setSlideDirection("left");
        setProjectIndex((currentIndex) => Math.max(currentIndex - 1, 0));
    };

    const showNextProject = () => {
        setSlideDirection("right");
        setProjectIndex((currentIndex) => Math.min(currentIndex + 1, projects.length - 1));
    };

    const selectProject = (index) => {
        setSlideDirection(index > projectIndex ? "right" : "left");
        setProjectIndex(index);
    };

  return (
    <div class={theme.grid}>
        <div class={theme.cardContainer}>
            <div class={theme.card} >
                <button type="button" onClick={showPreviousProject} disabled={projectIndex === 0} aria-label="Vorige project" class={theme.projectButton}><FaArrowLeft /></button>
                    <div key={projectIndex} class={`project-slide-${slideDirection} flex-1`}>
                        {projects[projectIndex]}
                    </div>
                <button type="button" onClick={showNextProject} disabled={projectIndex === projects.length - 1} aria-label="Volgende project" class={theme.projectButton}><FaArrowRight /></button>
            </div>
            <div class={theme.indicators} aria-label="Projecten">
                {projects.map((_, index) => (
                    <button
                    key={index}
                    type="button"
                    onClick={() => selectProject(index)}
                    aria-label={`Ga naar project ${index + 1}`}
                    aria-current={projectIndex === index ? "true" : undefined}
                    class={`h-3 w-3 rounded-full border border-yellow-500 transition-colors ${projectIndex === index ? "bg-yellow-500" : "bg-white"}`}
                    />
                ))}
            </div>
        </div>
    </div>
    );  
}
export default CardDisplay;
