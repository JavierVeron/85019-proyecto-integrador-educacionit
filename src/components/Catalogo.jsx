import { useEffect, useState } from "react"
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import Card from "./Card"

const Catalogo = () => {
    const productos = useSelector(state => state.productos.productos);
    const [items, setItems] = useState([]);
    const {categoria} = useParams();

    useEffect(() => {
        setItems(categoria ? productos.filter(item => item.categoria == categoria) : productos);
    }, [productos, categoria])

    if (items.length == 0) {
        return (
            <div className="container my-5">
                <div className="row">
                    <div className="col text-center">
                        <div className="alert alert-danger" role="alert">
                            <h3 className="fw-bold">No hay Productos!</h3>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="container-fluid bg-light py-5">
            <div className="container my-5">
                <div className="row">
                    {
                        items.map(item => (
                            <Card key={item.id} item={item} />
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export default Catalogo