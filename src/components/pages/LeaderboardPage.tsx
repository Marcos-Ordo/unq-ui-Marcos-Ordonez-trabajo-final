import { useLeaderboard } from "../../context/LeaderboardContext";

function LeaderboardPage() {
    const { usuarios } = useLeaderboard();

    return (
        <table>
            <thead>
                <tr>
                    <th>Jugador</th>
                    <th>Puntaje</th>
                </tr>
            </thead>
            <tbody>
                {usuarios.map(usuario => (
                    <tr key={usuario.id}>
                        <td>{usuario.nombre}</td>
                        <td>{usuario.puntaje}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}

export default LeaderboardPage;
