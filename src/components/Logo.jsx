import { Link } from "react-router-dom"

const Logo = () => {
    return (
        <div className="container">
            <div className="row">
                <div className="col text-center">
                    <Link to={"/"}>
                        <img src="/images/logo.png" alt="Frávega" />
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Logo