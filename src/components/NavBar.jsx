import { useSelector } from "react-redux"
import { NavLink } from "react-router-dom"

const NavBar = () => {
    const total = useSelector(state => state.carrito.total);

    return (
        <div className="container">
            <div className="row">
                <div className="col">
                    <ul className="nav justify-content-center">
                        <li className="nav-item">
                            <NavLink to={"/productos/tv"} className="nav-link text-black">TV</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to={"/productos/electrodomesticos"} className="nav-link text-black">Electrodomésticos</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to={"/productos/deportes"} className="nav-link text-black">Deportes</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to={"/productos/herramientas"} className="nav-link text-black">Herramientas</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to={"/alta"} className="nav-link text-black">Alta</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to={"/carrito"} className="nav-link text-black position-relative">
                                <i className="bi bi-cart"></i>{total > 0 ? <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">{total}</span> : ""}
                            </NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default NavBar