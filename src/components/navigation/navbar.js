import { Link } from 'react-router';
import NavbarButton from './navbarbutton';
import logo from "../../images/Logo2.png";

const theme = {
    navBar: "border-b-2 border-black h-fit bg-white flex flex-row w-full h-32 sticky top-0 z-10",
    logo: "h-24 m-2 self-center",
    quotationButton: "text-lg border-black bg-yellow-400 border-2 h-fit self-center ml-auto mr-3 p-4 rounded hover:bg-yellow-300"
};


function Navbar() {
    return (
        <nav class={theme.navBar}>
            <Link to="/">
                <img src={logo} class={theme.logo} alt="Robin Bouw logo" />
            </Link>
            <NavbarButton to="/aboutus" text="Over ons"/>
            <NavbarButton to="/contact" text="Contact"/>
            <NavbarButton to="/termsandconditions" text="Algemene voorwaarden"/>

            <Link to="/quotation" class={theme.quotationButton}>Offerte Aanvragen</Link>
        </nav>
    );
}

export default Navbar;
