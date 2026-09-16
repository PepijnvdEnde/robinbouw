import { Link } from 'react-router';

function NavbarButton({ to, text }) {
  return (
      <Link to={to}  class='border-yellow-400 border-2 h-fit self-center p-2 rounded mx-3  hover:border-yellow-200 ' >{text}</Link>
  );
}

export default NavbarButton;