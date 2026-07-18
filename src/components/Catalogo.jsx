import { useEffect, useState } from "react"
import productosJSON from "../assets/productos.json"
import Card from "./Card"
import { useParams } from "react-router-dom";

const Catalogo = () => {
    const [items, setItems] = useState(productosJSON);
    const {categoria} = useParams();

    useEffect(() => {
        setItems(categoria ? productosJSON.filter(item => item.categoria == categoria) : productosJSON);
    }, [categoria])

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