import logo from "../../images/logo_clear.png";

const theme = {
    logoContainer: "max-w-80",
    logo: "m-2 self-center",
};

function Logo () {
    return (
        <div class={theme.logoContainer}>
            <img src={logo} class={theme.logo} alt="Robin Bouw logo" />
        </div>
        );
}

export default Logo;