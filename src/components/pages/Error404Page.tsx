import { Link } from "react-router";
import "./styles/Error404.css";

function Error404Page() {
    return (
        <div className="error404">
            <p className="error404-codigo">404</p>
            <h2 className="error404-titulo">Recurso no encontrado</h2>
            <p className="error404-texto">La página que buscás no existe.</p>
            <Link to="/" className="error404-boton">Volver al inicio</Link>
        </div>
    )
}

export default Error404Page;
