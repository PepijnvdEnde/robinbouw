import { Link } from "react-router";

const theme = {
    grid: "grid",
    cardContainer: "w-1/3 flex place-self-center flex-col items-center border-2 border-black rounded p-2",
    textContainer: "my-5" ,
    text: "text-lg",
    description: "text-gray-400",
    buttonContainer: "flex mb-2",
    quotationButton: "border-2 border-black bg-yellow-400 p-3 rounded mx-2 hover:bg-yellow-300",
    button: "border-2 border-yellow-400 p-3 rounded mx-2 hover:border-yellow-300"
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
                <Link to="/quotation" class={theme.quotationButton}>Offerte Aanvragen</Link>
                <Link to="/aboutus" class={theme.button}>Meer info</Link>
            </div>
        </div>
    </div>
    );
}

export default MoreInfoCard;