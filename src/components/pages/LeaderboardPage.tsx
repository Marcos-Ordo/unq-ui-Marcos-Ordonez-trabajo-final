import { useLeaderboard } from "../../context/LeaderboardContext";
import "./styles/Leaderboard.css";

function LeaderboardPage() {
    const { usuarios } = useLeaderboard();

    return (
        <div className="leaderboard">
            <h1 className="leaderboard-titulo">Leaderboard</h1>
            {usuarios.length === 0
                ? <p className="leaderboard-vacio">Todavía no hay partidas guardadas.</p>
                : <table className="leaderboard-tabla">
                    <thead>
                        <tr>
                            <th className="leaderboard-posicion">#</th>
                            <th>Jugador</th>
                            <th className="leaderboard-puntaje">Puntaje</th>
                        </tr>
                    </thead>
                    <tbody>
                        {usuarios.map((usuario, i) => (
                            <tr key={usuario.id}>
                                <td className="leaderboard-posicion">{i + 1}</td>
                                <td>{usuario.nombre}</td>
                                <td className="leaderboard-puntaje">{usuario.puntaje}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            }
        </div>
    )
}

export default LeaderboardPage;
