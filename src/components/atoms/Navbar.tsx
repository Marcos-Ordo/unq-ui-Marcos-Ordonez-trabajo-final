import { NavLink } from "react-router";
import "./styles/Navbar.css";

function Navbar() {
    return (
        <nav className="navbar">
            <NavLink to="/juego" className="navbar-link">Jugar</NavLink>
            <NavLink to="/" end className="navbar-titulo">Palabras encadenadas</NavLink>
            <NavLink to="/leaderboard" className="navbar-link">Leaderboard</NavLink>
        </nav>
    )
}

export default Navbar;
