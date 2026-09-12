import '../App.css';
import logo from "../images/Logo.png";

function Navbar() {
  return (
    <nav className='border-b-4 border-yellow-100 h-fit'>
      <img src={logo} className="h-40 border-2 border-black" alt="Robin Bouw logo" />
    </nav>
  );
}

export default Navbar;
