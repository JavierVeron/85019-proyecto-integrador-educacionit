import { EDITAR_ITEM_EXITO, ELIMINAR_ITEM_EXITO, GUARDAR_ITEM_EXITO, OBTENER_PRODUCTOS_EXITO } from "../types/ProductTypes";

const initialState = {
    productos:[],
    total:0
}

const ProductReducer = (state = initialState, action) => {
    switch(action.type) {
        case OBTENER_PRODUCTOS_EXITO:
            return {...state, productos:action.payload, total:action.payload.length};

        case GUARDAR_ITEM_EXITO: {
            const productos = [...state.productos, action.payload];
            return {...state, productos, total:productos.length};
        }

        case EDITAR_ITEM_EXITO: {
            const productos = state.productos.map(item => item.id == action.payload.id ? action.payload : item);
            return {...state, productos};
        }

        case ELIMINAR_ITEM_EXITO: {
            const productos = state.productos.filter(item => item.id != action.payload);
            return {...state, productos, total:productos.length};
        }

        default:
            return state;
    }
}

export default ProductReducer
