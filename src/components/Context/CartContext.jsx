import { createContext, useEffect, useState } from "react";
import mockAPI from "../mockAPI";

export const CartContext = createContext("");

const CartContextProvider = ({children}) => {
    const [productos, setProductos] = useState([]);
    const [carrito, setCarrito] = useState([]);

    useEffect(() => {
        (async () => {
            const response = await mockAPI.get("/productos");
            setProductos(response.data);
        })();
    }, [])

    const agregarProductoAlCarrito = (id) => {
        let producto = carrito.find(item => item.id == id);

        if (producto) {
            producto.cantidad++;
            setCarrito([...carrito]);
        } else {
            producto = productos.find(item => item.id == id);
            producto.cantidad = 1;
            setCarrito([...carrito, producto]);
        }

        console.log("Se agregó correctamente el Producto #" + id + " al Carrito!");
    }

    const eliminarProductoDelCarrito = (id) => {
        const carritoActualizado = carrito.filter(item => item.id != id);
        setCarrito([...carritoActualizado]);
        console.log("Se eliminó correctamente el Producto #" + id + " del Carrito!");
    }

    const vaciarCarrito = () => {
        setCarrito([]);
        console.log("Se vació el Carrito!");
    }

    const incrementarItem = (id) => {
        let producto = carrito.find(item => item.id == id);

        if (producto.cantidad < producto.stock) {
            producto.cantidad++;
            setCarrito([...carrito]);
        }
    }

    const decrementarItem = (id) => {
        let producto = carrito.find(item => item.id == id);

        if (producto.cantidad > 1) {
            producto.cantidad--;
            setCarrito([...carrito]);
        }
    }

    const generarPedidoCarrito = async (pedido) => {
        return await mockAPI.post("/pedidos", pedido);
    }

    const totalProductosCarrito = () => {
        return carrito.reduce((acum, item) => acum += item.cantidad, 0)
    }

    const sumaProductosCarrito = () => {
        return carrito.reduce((acum, item) => acum += item.precio * item.cantidad, 0)
    }

    return <CartContext.Provider value={{productos, carrito, agregarProductoAlCarrito, eliminarProductoDelCarrito, vaciarCarrito, totalProductosCarrito, sumaProductosCarrito, incrementarItem, decrementarItem, generarPedidoCarrito}}>
        {children}
    </CartContext.Provider>
}

export default CartContextProvider