import Sidebar from "../components/Sidebar";
import "../styles/estilos.css";

function Productos() {

    const productos = [
        {
            id: 1,
            nombre: "Rodamiento SKF",
            referencia: "SKF6205",
            precio: 25000,
            stock: 18
        },
        {
            id: 2,
            nombre: "Cable de Acero",
            referencia: "CA-10MM",
            precio: 120000,
            stock: 8
        },
        {
            id: 3,
            nombre: "Polea Industrial",
            referencia: "PI-250",
            precio: 85000,
            stock: 12
        }
    ];

    return (

        <div className="container-fluid">

            <div className="row">

                <Sidebar />

                <div className="col-md-10 p-4">

                    <h2>Gestión de Productos</h2>

                    <div className="card p-4 mb-4">

                        <form>

                            <label>Nombre</label>

                            <input
                                type="text"
                                className="form-control"
                                placeholder="Nombre del producto"
                            />

                            <label className="mt-3">Referencia</label>

                            <input
                                type="text"
                                className="form-control"
                                placeholder="Referencia"
                            />

                            <label className="mt-3">Descripción</label>

                            <textarea
                                className="form-control"
                                rows="3">
                            </textarea>

                            <label className="mt-3">Precio</label>

                            <input
                                type="number"
                                className="form-control"
                            />

                            <label className="mt-3">Stock</label>

                            <input
                                type="number"
                                className="form-control"
                            />

                            <button
                                type="submit"
                                className="btn btn-primary mt-4">

                                Guardar Producto

                            </button>

                        </form>

                    </div>

                    <div className="card p-4">

                        <table className="table table-striped">

                            <thead>

                                <tr>

                                    <th>ID</th>
                                    <th>Nombre</th>
                                    <th>Referencia</th>
                                    <th>Precio</th>
                                    <th>Stock</th>

                                </tr>

                            </thead>

                            <tbody>

                                {productos.map((producto) => (

                                    <tr key={producto.id}>

                                        <td>{producto.id}</td>
                                        <td>{producto.nombre}</td>
                                        <td>{producto.referencia}</td>
                                        <td>${producto.precio}</td>
                                        <td>{producto.stock}</td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Productos;