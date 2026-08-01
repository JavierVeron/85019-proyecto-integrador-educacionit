import { useContext, useState } from "react"
import productosJSON from "../assets/productos.json"
import { ModalContext } from "./Context/ModalContext"

const Alta = () => {
    const { mostrarModal } = useContext(ModalContext);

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
    const [modoEdicion, setModoEdicion] = useState(false);
    const [idEdicion, setIdEdicion] = useState(0);

    const generarId = () => {
        return (productos.length + 1);
    }

    const limpiarCampos = () => {
        setNombre("");
        setPrecio("");
        setStock("");
        setMarca("");
        setCategoria("");
        setDetalles("");
        setFoto("");
        setEnvio("");
    }

    const cancelarEdicion = () => {
        setModoEdicion(false);
        setIdEdicion(0);
        limpiarCampos();
    }

    const guardarItem = () => {
        const id = generarId(); // Generar un id autoincremental
        const producto = {id, nombre, precio, stock, marca, categoria, detalles, foto, envio:(envio === "true" ? true : false)};
        setProductos([...productos, producto]); // Pisar mi estado Producto, con un nuevo Array que tiene los 12 productos originales + nuevo Producto creado
        mostrarModal("Se agregó correctamente el Producto #" + id, null, "Producto Guardado");
    }

    const editarItem = () => {
        const producto = productos.find(item => item.id == idEdicion);
        producto.nombre = nombre;
        producto.precio = precio;
        producto.stock = stock;
        producto.marca = marca;
        producto.categoria = categoria;
        producto.detalles = detalles;
        producto.foto = foto;
        producto.envio = envio === "true" ? true : false;
        mostrarModal("Se actualizó correctamente el Producto #" + idEdicion, null, "Producto Actualizado");
        cancelarEdicion();
    }

    const eliminarItem = (id) => {
        const productosActualizados = productos.filter(item => item.id != id);
        setProductos([...productosActualizados]);
        mostrarModal("Se eliminó correctamente el Producto #" + id, null, "Producto Eliminado");
    }

    const editarProducto = (id) => {
        setModoEdicion(true);
        setIdEdicion(id);
        const producto = productos.find(item => item.id == id);      
        setNombre(producto.nombre);
        setPrecio(producto.precio);
        setStock(producto.stock);
        setMarca(producto.marca);
        setCategoria(producto.categoria);
        setDetalles(producto.detalles);
        setFoto(producto.foto);
        setEnvio(producto.envio);
    }

    const eliminarProducto = (id) => {
        const producto = productos.find(item => item.id == id);
        mostrarModal(`¿Desea eliminar el Producto: ${producto.nombre}?`, () => eliminarItem(id), "Eliminar Producto");
    }

    return (
        <>
            <div className="container my-5">
                <div className="row">
                    <div className="col-md-6 offset-md-3 bg-white p-5">
                        <h1 className="fw-bold">{modoEdicion ? "Editar" : "Alta de"} Producto</h1>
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
                                    <option value="tv">TV</option>
                                    <option value="electrodomesticos">Electrodomésticos</option>
                                    <option value="deportes">Deportes</option>
                                    <option value="herramientas">Herramientas</option>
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
                            <button type="button" className={`btn ${modoEdicion ? "btn-warning" : "btn-primary"}`} onClick={modoEdicion ?editarItem : guardarItem}>{modoEdicion ? "Editar" : "Guardar"}</button> {modoEdicion && <button className="btn btn-danger" onClick={cancelarEdicion}>Cancelar</button>}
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
                                    {/* <th scope="col" className="text-center">Detalles</th> */}
                                    <th scope="col" className="text-center">Envío Gratis</th>
                                    <th scope="col" className="text-center"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    productos.map(item => (
                                        <tr key={item.id} className={`${item.id == idEdicion ? "table-active" : ""}`}>
                                            <td><img src={item.foto} alt={item.nombre} width={80} /></td>
                                            <td className="align-middle fw-light">{item.nombre}</td>
                                            <td className="align-middle text-center fw-light">${item.precio}</td>
                                            <td className="align-middle text-center fw-light">{item.stock}</td>
                                            <td className="align-middle text-center fw-light">{item.marca}</td>
                                            <td className="align-middle text-center fw-light">{item.categoria}</td>
                                            {/* <td className="align-middle fw-light">{item.detalles}</td> */}
                                            <td className="align-middle text-center fw-light">{item.envio ? <b>Sí</b> : <span>No</span>}</td>
                                            <td className="align-middle text-center"><button className="btn btn-warning btn-sm me-2" onClick={() => {editarProducto(item.id)}}>Editar</button><button className="btn btn-danger btn-sm" disabled={modoEdicion ? true : false} onClick={() => {eliminarProducto(item.id)}}>Eliminar</button></td>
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