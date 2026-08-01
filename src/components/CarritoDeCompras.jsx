import { useDispatch, useSelector } from "react-redux";
import { DECREMENTAR_ITEM_ACTION, ELIMINAR_PRODUCTO_CARRITO_ACTION, INCREMENTAR_ITEM_ACTION, VACIAR_CARRITO_ACTION } from "./Redux/actions/CartActions";
import { Link } from "react-router-dom";
import CarritoVacio from "./CarritoVacio";

const CarritoDeCompras = () => {
    const dispatch = useDispatch();
    const {carrito, total, suma} = useSelector(state => state.carrito);

    if (total == 0) {
        return (
            <CarritoVacio />
        )
    }

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col">
                    <table className="table">
                        <thead>
                            <tr>
                                <th scope="col" className="text-center"></th>
                                <th scope="col" className="text-center">Nombre</th>
                                <th scope="col" className="text-center">Marca</th>
                                <th scope="col" className="text-center">Precio U.</th>
                                <th scope="col" className="text-center">Cantidad</th>
                                <th scope="col" className="text-center">Precio</th>
                                <th scope="col" className="text-end"><button className="btn bg-secondary-subtle colorVioleta btn-sm" onClick={() => {dispatch(VACIAR_CARRITO_ACTION)}}>Vaciar Carrito</button></th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                carrito.map(item => (
                                    <tr key={item.id}>
                                        <td><img src={item.foto} alt={item.nombre} width={80} /></td>
                                        <td className="align-middle">{item.nombre}</td>
                                        <td className="align-middle text-center">{item.marca}</td>
                                        <td className="align-middle text-center">${item.precio}</td>
                                        <td className="align-middle text-center"><button className="btn bg-secondary-subtle colorVioleta btn-sm mx-1" onClick={() => {dispatch(DECREMENTAR_ITEM_ACTION(item.id))}}>-</button>{item.cantidad}<button className="btn bg-secondary-subtle colorVioleta btn-sm mx-1" onClick={() => {dispatch(INCREMENTAR_ITEM_ACTION(item.id))}}>+</button></td>
                                        <td className="align-middle text-center">${item.precio * item.cantidad}</td>
                                        <td className="align-middle text-end"><button className="btn bg-secondary-subtle colorVioleta btn-sm" onClick={() => {dispatch(ELIMINAR_PRODUCTO_CARRITO_ACTION(item.id))}}>Eliminar</button></td>
                                    </tr>
                                ))
                            }
                            <tr>
                                <td className="align-middle" colSpan={5}><b>Total a Pagar</b></td>
                                <td className="align-middle text-center"><b>${suma}</b></td>
                                <td className="align-middle text-end"><Link to={"/checkout"} className="btn bg-secondary-subtle colorVioleta btn-sm">Terminar Compra</Link></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default CarritoDeCompras