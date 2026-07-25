import Sidebar from "../components/Sidebar";
import "../styles/estilos.css";

function Dashboard() {

    return (

        <div className="container-fluid">

            <div className="row">

                <Sidebar />

                <div className="col-md-10 p-4">

                    <h2>Panel de Control - ImproStock</h2>

                    <p className="subtitulo">
                        Bienvenido al Sistema de Gestión de Inventarios ImproStock.
                    </p>

                    <hr />

                    <div className="row">

                        <div className="col-md-4 mb-4">

                            <div className="card p-4">

                                <h5>Módulos</h5>

                                <h2 className="text-primary">1</h2>

                                <p>Módulo de productos disponible.</p>

                            </div>

                        </div>

                        <div className="col-md-4 mb-4">

                            <div className="card p-4">

                                <h5>Frontend</h5>

                                <h2 className="text-success">React</h2>

                                <p>Aplicación desarrollada con React.</p>

                            </div>

                        </div>

                        <div className="col-md-4 mb-4">

                            <div className="card p-4">

                                <h5>Versión</h5>

                                <h2 className="text-warning">1.0</h2>

                                <p>Versión inicial del sistema.</p>

                            </div>

                        </div>

                    </div>

                    <div className="row">

                        <div className="col-md-6 mb-4">

                            <div className="card p-4">

                                <h4>Resumen General</h4>

                                <p>
                                    Desde este panel podrá acceder al módulo de productos,
                                    consultar el inventario y administrar la información
                                    del sistema.
                                </p>

                            </div>

                        </div>

                        <div className="col-md-6 mb-4">

                            <div className="card p-4">

                                <h4>Estado del Sistema</h4>

                                <ul>

                                    <li>✔ React funcionando.</li>

                                    <li>✔ Bootstrap integrado.</li>

                                    <li>✔ Componentes reutilizables.</li>

                                    <li>✔ Proyecto listo para continuar.</li>

                                </ul>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;