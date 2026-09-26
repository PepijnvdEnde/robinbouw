import { Link } from "react-router";

const theme = {
    grid: "grid",
    cardContainer: "flex place-self-center flex-col items-center p-2",
    textContainer: "mb-5" ,
    text: "text-3xl font-bold",
    description: "text-gray-400 text-center",
    buttonContainer: "flex mb-2",
    quotationButton: "bg-yellow-500 p-3 rounded mx-2 font-bold hover:bg-yellow-400",
    button: "bg-white border-2 border-yellow-500 p-3 rounded mx-2 hover:border-yellow-400"
};


function MoreInfoCard(){
    return (
        <div class={theme.grid}>
            <div class={theme.cardContainer}>
                <div class={theme.textContainer}>
                    <p class={theme.text}>Geïnteresseerd of meer informatie?</p>
                    <p class={theme.description}>Vraag een offerte aan of informeer uw zelf.</p>
                </div>
                <div class={theme.buttonContainer}>
                    <Link to="/offerte" class={theme.quotationButton}>Offerte Aanvragen</Link>
                    <Link to="/overons" class={theme.button}>Meer info</Link>
                </div>
            </div>
        </div>
    );
}

export default MoreInfoCard;