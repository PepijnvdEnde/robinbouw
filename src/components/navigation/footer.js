import { Link } from "react-router";
import { RxDotFilled } from "react-icons/rx";

const theme = {
    footer: "border-t-2 mt-8 border-black flex gap-4 place-content-evenly w-full",
   linkContainer: "flex flex-col",
   link: "flex",
   dot: "text-yellow-400 self-center"
};


function Footer(){
    return (
        <footer class={theme.footer}>
            <div class={theme.linkContainer}>
                <Link class={theme.link} to="/"><RxDotFilled class={theme.dot}/> Home</Link>
                <Link class={theme.link} to="/aboutus"><RxDotFilled class={theme.dot}/> Over ons</Link> 
                <Link class={theme.link} to="/contact"><RxDotFilled class={theme.dot}/> Contact</Link> 
                <Link class={theme.link} to="/termsandconditions"><RxDotFilled class={theme.dot}/> Algemene voorwaarden</Link>
            </div>
            <div>
                <p>Contact info</p>
                <p class={theme.link}><RxDotFilled class={theme.dot}/>Tel: 123456789</p>
                <p class={theme.link}><RxDotFilled class={theme.dot}/>Email: persoon@topleveldomein.landcode</p>
                <p class={theme.link}><RxDotFilled class={theme.dot}/>Adress: 123456789</p>
            </div>
        </footer>
    );
}

export default Footer;