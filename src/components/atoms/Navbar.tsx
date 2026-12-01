import { useNavigate } from "react-router";

function Navbar() {
    const navigate = useNavigate();

    return (
        <nav className="navbar">
            <div onClick={() => void navigate('/juego')}>
                <p>Jugar</p>
            </div>
            <div onClick={() => void navigate('/')}>
                <p>Palabras encadenadas</p>
            </div>
            <div onClick={() => void navigate('/leaderboard')}>
                <p>Leaderboard</p>
            </div>
        </nav>
    )
}

export default Navbar;
