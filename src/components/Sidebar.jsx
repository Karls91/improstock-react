import { Link } from "react-router-dom";
import logo from "../assets/logo-improstock.png";

function Sidebar() {

    return (

        <div className="col-md-2 sidebar">

            <div className="text-center mt-4 mb-4">

                <img
                    src={logo}
                    alt="ImproStock"
                    className="logo"
                />

            </div>

            <Link to="/dashboard" className="d-block mb-3 text-decoration-none">
                🏠 Dashboard
            </Link>

            <Link to="/productos" className="d-block mb-3 text-decoration-none">
                📦 Productos
            </Link>

            <Link to="/" className="d-block mb-3 text-decoration-none">
                🚪 Cerrar sesión
            </Link>

        </div>

    );

}

export default Sidebar;