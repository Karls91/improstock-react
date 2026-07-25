import { useNavigate } from "react-router-dom";
import "../styles/estilos.css";
import logo from "../assets/logo-improstock.png";

function Login() {

    const navigate = useNavigate();

    const iniciarSesion = (e) => {

        e.preventDefault();

        // Solo redirige al Dashboard. Por ahora no se valida usuario. Se arreglará después 

        navigate("/dashboard");

    };

    return (

        <div className="login-container">

            <div className="login-card">

                <img
                    src={logo}
                    alt="ImproStock"
                    className="logo"
                />

                <h2>Inicio de Sesión</h2>

                <p className="subtitulo">
                    Sistema de Gestión de Inventarios y Pedidos
                </p>

                <form onSubmit={iniciarSesion}>

                    <label>Correo electrónico</label>

                    <input
                        type="email"
                        className="form-control"
                        placeholder="correo@empresa.com"
                        required
                    />

                    <label className="mt-3">
                        Contraseña
                    </label>

                    <input
                        type="password"
                        className="form-control"
                        placeholder="********"
                        required
                    />

                    <button
                        type="submit"
                        className="btn btn-primary mt-4">

                        Ingresar

                    </button>

                </form>

            </div>

        </div>

    );

}

export default Login;