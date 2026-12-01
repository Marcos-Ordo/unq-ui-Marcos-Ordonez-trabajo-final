import { useLeaderboard } from "../../context/LeaderboardContext";

function LeaderboardPage() {
    const { usuarios } = useLeaderboard();

    return (
        <table>
            <tr>
                <th>Jugador</th>
                <th>Puntaje</th>
            </tr>
            {usuarios.map(usuarios => {
                return (
                    <tr>
                        <td>{usuarios.nombre}</td>
                        <td>{usuarios.puntaje}</td>
                    </tr>
                )
            })}
        </table>
    )
}

export default LeaderboardPage;
