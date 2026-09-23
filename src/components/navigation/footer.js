import { Link } from "react-router";
import { RxDotFilled } from "react-icons/rx";

const theme = {
    footer: "border-t-2 mt-6 border-black w-full pt-2",
    infoContainer: "flex gap-4 place-content-evenly w-full",
    linkContainer: "flex flex-col",
    contactText: "font-bold",
    link: "flex",
    dot: "text-yellow-400 self-center",
    disclaimerContainer: "flex place-content-center gap-3 text-gray-400",
    property: "",
    developer: "underline"
};


function Footer(){
    return (
        <footer class={theme.footer}>
            <div class={theme.infoContainer}>
                <div class={theme.linkContainer}>
                    <Link class={theme.link} to="/"><RxDotFilled class={theme.dot}/> Home</Link>
                    <Link class={theme.link} to="/aboutus"><RxDotFilled class={theme.dot}/> Over ons</Link> 
                    <Link class={theme.link} to="/contact"><RxDotFilled class={theme.dot}/> Contact</Link> 
                    <Link class={theme.link} to="/termsandconditions"><RxDotFilled class={theme.dot}/> Algemene voorwaarden</Link>
                    <Link class={theme.link} to="/quotation"><RxDotFilled class={theme.dot}/> Offerte aanvragen</Link>
                </div>
                <div>
                    <p class={theme.contactText}>Contact info</p>
                    <p class={theme.link}><RxDotFilled class={theme.dot}/>Tel: 123456789</p>
                    <p class={theme.link}><RxDotFilled class={theme.dot}/>Email: persoon@topleveldomein.landcode</p>
                    <p class={theme.link}><RxDotFilled class={theme.dot}/>Adress: 123456789</p>
                    <p class={theme.link}><RxDotFilled class={theme.dot}/>KvK nummer: 123456789</p>
                </div>
            </div>
            <div class={theme.disclaimerContainer}>
                <p class={theme.property}>Eigendom van RobinBouw</p>
                <p class={theme.developer}>Gemaakt door <a href="https://www.linkedin.com/in/pepijn-van-den-ende">Pepijn van den Ende</a></p>
            </div>
        </footer>
    );
}

export default Footer;