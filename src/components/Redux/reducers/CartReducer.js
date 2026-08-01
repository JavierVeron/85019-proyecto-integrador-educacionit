import { AGREGAR_PRODUCTO_CARRITO_CONFIRMADO, DECREMENTAR_ITEM, ELIMINAR_PRODUCTO_CARRITO, GENERAR_PEDIDO_CARRITO_ERROR, GENERAR_PEDIDO_CARRITO_EXITO, INCREMENTAR_ITEM, VACIAR_CARRITO } from "../types/CartTypes";

const CART_STORAGE_KEY = "carrito";

const calcularTotales = (carrito) => ({
    total: carrito.reduce((acum, item) => acum + item.cantidad, 0),
    suma: carrito.reduce((acum, item) => acum + item.precio * item.cantidad, 0)
})

const cargarCarritoGuardado = () => {
    try {
        const carritoGuardado = localStorage.getItem(CART_STORAGE_KEY);
        return carritoGuardado ? JSON.parse(carritoGuardado) : [];
    } catch {
        return [];
    }
}

const carritoInicial = cargarCarritoGuardado();

const initialState = {
    carrito: carritoInicial,
    ...calcularTotales(carritoInicial),
    pedidoRealizado:false,
    pedidoError:false
}

const CartReducer = (state = initialState, action) => {
    switch(action.type) {
        case AGREGAR_PRODUCTO_CARRITO_CONFIRMADO: {
            const productoExistente = state.carrito.find(item => item.id == action.payload.id);
            const carrito = productoExistente
                ? state.carrito.map(item => item.id == action.payload.id ? {...item, cantidad:item.cantidad + 1} : item)
                : [...state.carrito, {...action.payload, cantidad:1}];

            return {...state, carrito, ...calcularTotales(carrito), pedidoRealizado:false, pedidoError:false};
        }

        case ELIMINAR_PRODUCTO_CARRITO: {
            const carrito = state.carrito.filter(item => item.id != action.payload);
            return {...state, carrito, ...calcularTotales(carrito)};
        }

        case VACIAR_CARRITO:
            return {...state, carrito:[], total:0, suma:0};

        case INCREMENTAR_ITEM: {
            const carrito = state.carrito.map(item => item.id == action.payload && item.cantidad < item.stock ? {...item, cantidad:item.cantidad + 1} : item);
            return {...state, carrito, ...calcularTotales(carrito)};
        }

        case DECREMENTAR_ITEM: {
            const carrito = state.carrito.map(item => item.id == action.payload && item.cantidad > 1 ? {...item, cantidad:item.cantidad - 1} : item);
            return {...state, carrito, ...calcularTotales(carrito)};
        }

        case GENERAR_PEDIDO_CARRITO_EXITO:
            return {...state, carrito:[], total:0, suma:0, pedidoRealizado:true, pedidoError:false};

        case GENERAR_PEDIDO_CARRITO_ERROR:
            return {...state, pedidoRealizado:false, pedidoError:true};

        default:
            return state;
    }
}

export default CartReducer
