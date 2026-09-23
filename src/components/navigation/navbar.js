import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import NavbarButton from './navbarbutton';
import logo from "../../images/Logo2.png";

const theme = {
    navBar: "border-b-2 border-black h-fit bg-white flex flex-row w-full h-32 sticky top-0 z-10",
    releasedNavBar: "absolute left-0 z-10 flex h-32 w-full flex-row border-b-2 border-black bg-white",
    navPlaceholder: "h-32",
    logo: "h-24 m-2 self-center",
    quotationButton: "text-lg bg-yellow-400 h-fit self-center ml-auto mr-3 p-4 rounded hover:bg-yellow-300"
};


function Navbar() {
    const [isReleased, setIsReleased] = useState(false);
    const [releaseTop, setReleaseTop] = useState(0);

    useEffect(() => {
        const updateNavbarPosition = () => {
            const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
            const threshold = scrollableHeight * 0.4;

            if (window.scrollY >= threshold && !isReleased) {
                setReleaseTop(window.scrollY);
                setIsReleased(true);
            } else if (window.scrollY < threshold && isReleased) {
                setIsReleased(false);
            }
        };

        updateNavbarPosition();
        window.addEventListener('scroll', updateNavbarPosition);

        return () => window.removeEventListener('scroll', updateNavbarPosition);
    }, [isReleased]);

    return (
        <>
            {isReleased && <div class={theme.navPlaceholder} aria-hidden="true" />}
            <nav
                class={isReleased ? theme.releasedNavBar : theme.navBar}
                style={isReleased ? { top: `${releaseTop}px` } : undefined}
            >
                <Link to="/">
                    <img src={logo} class={theme.logo} alt="Robin Bouw logo" />
                </Link>
                <NavbarButton to="/aboutus" text="Over ons"/>
                <NavbarButton to="/contact" text="Contact"/>
                <NavbarButton to="/termsandconditions" text="Algemene voorwaarden"/>

                <Link to="/quotation" class={theme.quotationButton}>Offerte Aanvragen</Link>
            </nav>
        </>
    );
}

export default Navbar;
