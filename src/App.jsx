import { useEffect } from "react"
import { useDispatch } from "react-redux"
import Alta from "./components/Alta"
import CarritoDeCompras from "./components/CarritoDeCompras"
import Catalogo from "./components/Catalogo"
import Checkout from "./components/Checkout"
import Footer from "./components/Footer"
import Header from "./components/Header"
import { Routes, Route } from "react-router-dom"
import { OBTENER_PRODUCTOS_ACTION } from "./components/Redux/actions/ProductActions"

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(OBTENER_PRODUCTOS_ACTION);
  }, [])

  return (
    <>
      <Header />
      <Routes>
        <Route path={"/"} element={<Catalogo />} />
        <Route path={"/productos"} element={<Catalogo />} />
        <Route path={"/productos/:categoria"} element={<Catalogo />} />
        <Route path={"/alta"} element={<Alta />} />
        <Route path={"/carrito"} element={<CarritoDeCompras />} />
        <Route path={"/checkout"} element={<Checkout />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
