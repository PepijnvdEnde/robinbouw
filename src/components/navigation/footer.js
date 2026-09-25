import { Link } from "react-router";
import { RxDotFilled } from "react-icons/rx";
import logo from "../../images/Logo2.png";
import { FaPhoneAlt } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";
import { FaRegBuilding } from "react-icons/fa";
import { CiBank } from "react-icons/ci";

const theme = {
    footer: "mt-16 w-full border-t-2 border-black",
    inner: "mx-auto max-w-6xl py-6 px-8",
    infoContainer: "grid gap-10 grid-cols-3",
    brandContainer: "self-center",
    sectionTitle: "mb-4 text-sm font-bold uppercase text-yellow-500",
    linkContainer: "flex flex-col",
    link: "flex w-fit items-center py-1 transition hover:text-yellow-500",
    dot: "mr-1 text-yellow-500",
    contactContainer: "",
    contactLine: "py-1 flex gap-2 items-center",
    disclaimerContainer: "mt-3 flex flex-row gap-2 border-t border-slate-800 pt-6 text-sm text-slate-500 justify-between",
    developer: "underline transition hover:text-yellow-500",
};


function Footer(){
    return (
        <footer class={theme.footer}>
            <div class={theme.inner}>
                <div class={theme.infoContainer}>
                    <div class={theme.brandContainer}>
                        <img src={logo} class={theme.logo} alt="Robin Bouw logo" />
                    </div>
                    <div>
                        <p class={theme.sectionTitle}>Navigatie</p>
                        <div class={theme.linkContainer}>
                    <Link class={theme.link} to="/"><RxDotFilled class={theme.dot}/> Home</Link>
                    <Link class={theme.link} to="/aboutus"><RxDotFilled class={theme.dot}/> Over ons</Link> 
                    <Link class={theme.link} to="/contact"><RxDotFilled class={theme.dot}/> Contact</Link> 
                    <Link class={theme.link} to="/termsandconditions"><RxDotFilled class={theme.dot}/> Algemene voorwaarden</Link>
                    <Link class={theme.link} to="/quotation"><RxDotFilled class={theme.dot}/> Offerte aanvragen</Link>
                        </div>
                    </div>
                    <div class={theme.contactContainer}>
                        <p class={theme.sectionTitle}>Contact</p>
                        <p class={theme.contactLine}><FaPhoneAlt class={theme.dot}/> Tel: 123456789</p>
                        <p class={theme.contactLine}><MdOutlineEmail class={theme.dot}/> Email: persoon@topleveldomein.landcode</p>
                        <p class={theme.contactLine}><IoLocationOutline class={theme.dot}/> Adres: Nassauplein 13, Venray</p>
                        <p class={theme.contactLine}><FaRegBuilding class={theme.dot}/> KvK nummer: 123456789</p>
                        <p class={theme.contactLine}><CiBank class={theme.dot}/> IBan nummer: 123456789</p>
                    </div>
                </div>
                <div class={theme.disclaimerContainer}>
                    <p>Eigendom van RobinBouw</p>
                    <p >Gemaakt door <a class={theme.developer} href="https://www.linkedin.com/in/pepijn-van-den-ende">Pepijn van den Ende</a></p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;