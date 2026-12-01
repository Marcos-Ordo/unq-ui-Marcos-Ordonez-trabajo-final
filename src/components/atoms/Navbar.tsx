import { useNavigate } from "react-router";

function Navbar() {
    const navigate = useNavigate();

    return (
        <nav className="navbar">
            <div onClick={() => navigate('/juego')}>
                <p>Jugar</p>
            </div>
            <div onClick={() => navigate('/')}>
                <p>Palabras encadenadas</p>
            </div>
            <div onClick={() => navigate('/leaderboard')}>
                <p>Leaderboard</p>
            </div>
        </nav>
    )
}

export default Navbar;
