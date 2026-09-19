import { Link } from 'react-router';

const theme = {
    button: "border-yellow-400 border-2 h-fit self-center p-2 rounded mx-3  hover:border-yellow-300"
};

function NavbarButton({ to, text }) {
    return (
        <Link to={to}  class={theme.button}>{text}</Link>
    );
}

export default NavbarButton;