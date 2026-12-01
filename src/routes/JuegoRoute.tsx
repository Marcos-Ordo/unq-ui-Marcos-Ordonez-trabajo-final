import { useLocation } from "react-router";
import JuegoProvider from "../context/JuegoProvider";
import JuegoPage from "../components/pages/JuegoPage";

function JuegoRoutes() {
    const { key } = useLocation();
    return (
        <JuegoProvider key={key}>
            <JuegoPage />
        </JuegoProvider>
    )
}

export default JuegoRoutes;
