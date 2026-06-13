import { useState } from "react"
import productosJSON from "../assets/productos.json"

const Alta = () => {
    //const [productos, setProductos] = useState([]); // Inicialmente tengo un array de 0 productos
    const [productos, setProductos] = useState(productosJSON); // Inicialmente tengo un array de 12 productos
    const [nombre, setNombre] = useState("Smart TV Samsung 85” QLED 4K Q7 Tizen OS");
    const [precio, setPrecio] = useState(3499999);
    const [stock, setStock] = useState(2);
    const [marca, setMarca] = useState("Samsung");
    const [categoria, setCategoria] = useState("TV");
    const [detalles, setDetalles] = useState("Con el Samsung TV Q7 podrás mirar tus contenidos favoritos en gran definición. El potente escalado 4K te garantiza una resolución de hasta 4K para los contenidos que más te gustan. Por otro lado, Quantum HDR resalta los detalles y el contraste, para que puedas experimentar toda la potencia en cada imagen.");
    const [foto, setFoto] = useState("https://images.fravega.com/f500/ce1962dac757b80ea11082295a811303.jpg");
    const [envio, setEnvio] = useState(true);

    const generarId = () => {
        return (productos.length + 1);
    }

    const guardarItem = () => {
        const id = generarId(); // Generar un id autoincremental
        const producto = {id, nombre, precio, stock, marca, categoria, detalles, foto, envio:(envio === "true" ? true : false)};
        setProductos([...productos, producto]); // Pisar mi estado Producto, con un nuevo Array que tiene los 12 productos originales + nuevo Producto creado
        console.log("Se agregó correctamente el Producto #" + id);
    }

    return (
        <>
            <div className="container my-5">
                <div className="row">
                    <div className="col-md-6 offset-md-3 bg-white p-5">
                        <h1 className="fw-bold">Alta de Producto</h1>
                        <form>
                            <div className="mb-3">
                                <label className="form-label">Nombre</label>
                                <input type="text" className="form-control" value={nombre} onInput={(e) => {setNombre(e.target.value)}} />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Precio</label>
                                <input type="number" className="form-control" value={precio} onInput={(e) => {setPrecio(e.target.value)}} />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Stock</label>
                                <input type="number" className="form-control" value={stock} onInput={(e) => {setStock(e.target.value)}} />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Marca</label>
                                <input type="text" className="form-control" value={marca} onInput={(e) => {setMarca(e.target.value)}} />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Categoría</label>
                                <select className="form-select" value={categoria} onInput={(e) => {setCategoria(e.target.value)}}>
                                    <option value="TV">TV</option>
                                    <option value="Electrodomésticos">Electrodomésticos</option>
                                    <option value="Deportes">Deportes</option>
                                    <option value="Herramientas">Herramientas</option>
                                </select>
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Detalles</label>
                                <textarea className="form-control" rows={5} value={detalles} onInput={(e) => {setDetalles(e.target.value)}} />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Foto</label>
                                <input type="text" className="form-control" value={foto} onInput={(e) => {setFoto(e.target.value)}} />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Envío Gratis</label>
                                <select className="form-select" value={envio} onInput={(e) => {setEnvio(e.target.value)}}>
                                    <option value="true">Sí</option>
                                    <option value="false">No</option>
                                </select>
                            </div>
                            <button type="button" className="btn btn-primary" onClick={guardarItem}>Guardar</button>
                        </form>
                    </div>
                </div>

            </div>
            {productos.length == 0 ? <div className="container my-5">
                <div className="row">
                    <div className="col text-center">
                        <div className="alert alert-danger" role="alert">
                            <h3 className="fw-bold">No hay Productos!</h3>
                        </div>
                    </div>
                </div>
            </div> : <div className="container-fluid my-5 bg-white">
                <div className="row">
                    <div className="col">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th scope="col" className="text-center"></th>
                                    <th scope="col" className="text-center">Nombre</th>
                                    <th scope="col" className="text-center">Precio</th>
                                    <th scope="col" className="text-center">Stock</th>
                                    <th scope="col" className="text-center">Marca</th>
                                    <th scope="col" className="text-center">Categoría</th>
                                    <th scope="col" className="text-center">Detalles</th>
                                    <th scope="col" className="text-center">Envío Gratis</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    productos.map(item => (
                                        <tr key={item.id}>
                                            <td><img src={item.foto} alt={item.nombre} width={80} /></td>
                                            <td className="align-middle fw-light">{item.nombre}</td>
                                            <td className="align-middle text-center fw-light">{item.precio}</td>
                                            <td className="align-middle text-center fw-light">{item.stock}</td>
                                            <td className="align-middle text-center fw-light">{item.marca}</td>
                                            <td className="align-middle text-center fw-light">{item.categoria}</td>
                                            <td className="align-middle fw-light">{item.detalles}</td>
                                            <td className="align-middle text-center fw-light">{item.envio ? <b>Sí</b> : <span>No</span>}</td>
                                        </tr>
                                    ))
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>}
        </>
    )
}

export default Alta