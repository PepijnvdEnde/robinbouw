import { Link } from 'react-router';
import NavbarButton from './navbarbutton';
import logo from "../../images/Logo2.png";

const theme = {
    navBar: "border-b-2 border-black h-fit bg-white flex flex-row w-full h-32 sticky top-0 z-10",
    logo: "h-24 m-2 self-center",
    quotationButton: "text-lg bg-yellow-500 h-fit self-center ml-auto mr-3 p-4 rounded hover:bg-yellow-400 font-bold"
};


function Navbar() {
    return (
        <nav class={theme.navBar}>
            <Link to="/">
                <img src={logo} class={theme.logo} alt="Robin Bouw logo" />
            </Link>
            <NavbarButton to="/overons" text="Over ons"/>
            <NavbarButton to="/contact" text="Contact"/>
            <NavbarButton to="/algemenevoorwaarden" text="Algemene voorwaarden"/>

            <Link to="/offerte" class={theme.quotationButton}>Offerte Aanvragen</Link>
        </nav>
    );
}

export default Navbar;
