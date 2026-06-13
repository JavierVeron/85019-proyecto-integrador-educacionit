import productos from "../assets/productos.json"
import Card from "./Card"

const Catalogo = () => {
    //let productos = [];

    if (productos.length == 0) {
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
        <div className="container my-5">
            <div className="row">
                {
                    productos.map(item => (
                        <Card key={item.id} item={item} />
                    ))
                }
            </div>
        </div>
    )
}

export default Catalogo