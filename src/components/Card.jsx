import { useContext } from "react";
import { CartContext } from "./Context/CartContext";

const Card = ({item}) => {
    const {agregarProductoAlCarrito} = useContext(CartContext);
    
    return (
        <div className="col-md-3 mb-4">
            <div className="card">
                <img src={item.foto} className="card-img-top" alt={item.nombre} />
                <div className="card-body">
                    <p className="card-title">{item.nombre}</p>
                    <h5><b>${item.precio}</b></h5>
                    {item.envio && <span className="badge text-bg-success mb-3">Envío <b>GRATIS</b></span>}
                    <a href="#" className="btn bg-secondary-subtle colorVioleta btn-lg w-100" onClick={() => {agregarProductoAlCarrito(item.id)}}>Agregar al Carrito</a>
                </div>
            </div>
        </div>
    )
}

export default Card