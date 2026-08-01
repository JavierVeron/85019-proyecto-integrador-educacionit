import { all, call, put, select, takeEvery } from "redux-saga/effects";
import mockAPI from "../../mockAPI";
import modalService from "../../Context/modalService";
import { AGREGAR_PRODUCTO_CARRITO, GENERAR_PEDIDO_CARRITO } from "../types/CartTypes";
import { EDITAR_ITEM, ELIMINAR_ITEM, GUARDAR_ITEM, OBTENER_PRODUCTOS } from "../types/ProductTypes";
import { AGREGAR_PRODUCTO_CARRITO_CONFIRMADO_ACTION, GENERAR_PEDIDO_CARRITO_ERROR_ACTION, GENERAR_PEDIDO_CARRITO_EXITO_ACTION } from "../actions/CartActions";
import { EDITAR_ITEM_EXITO_ACTION, ELIMINAR_ITEM_EXITO_ACTION, GUARDAR_ITEM_EXITO_ACTION, OBTENER_PRODUCTOS_EXITO_ACTION } from "../actions/ProductActions";

// ---- Productos ----

function* obtenerProductosSaga() {
    try {
        const response = yield call([mockAPI, mockAPI.get], "/productos");
        yield put(OBTENER_PRODUCTOS_EXITO_ACTION(response.data));
    } catch (error) {
        modalService.mostrarModal("No se pudieron obtener los Productos!", null, "Error");
    }
}

function* guardarItemSaga(action) {
    try {
        const response = yield call([mockAPI, mockAPI.post], "/productos", action.payload);
        yield put(GUARDAR_ITEM_EXITO_ACTION(response.data));
        modalService.mostrarModal("Se agregó correctamente el Producto #" + response.data.id, null, "Producto Guardado");
    } catch (error) {
        modalService.mostrarModal("No se pudo guardar el Producto!", null, "Error");
    }
}

function* editarItemSaga(action) {
    try {
        const response = yield call([mockAPI, mockAPI.put], `/productos/${action.payload.id}`, action.payload);
        yield put(EDITAR_ITEM_EXITO_ACTION(response.data));
        modalService.mostrarModal("Se actualizó correctamente el Producto #" + response.data.id, null, "Producto Actualizado");
    } catch (error) {
        modalService.mostrarModal("No se pudo editar el Producto!", null, "Error");
    }
}

function* eliminarItemSaga(action) {
    const id = action.payload?.id ?? action.payload;

    try {
        yield call([mockAPI, mockAPI.delete], `/productos/${id}`);
        yield put(ELIMINAR_ITEM_EXITO_ACTION(id));
        modalService.mostrarModal("Se eliminó correctamente el Producto #" + id, null, "Producto Eliminado");
    } catch (error) {
        modalService.mostrarModal("No se pudo eliminar el Producto!", null, "Error");
    }
}

// ---- Carrito ----

function* agregarProductoAlCarritoSaga(action) {
    const productos = yield select((state) => state.productos.productos);
    const producto = productos.find(item => item.id == action.payload);

    if (producto) {
        yield put(AGREGAR_PRODUCTO_CARRITO_CONFIRMADO_ACTION(producto));
        /* modalService.mostrarModal("Se agregó correctamente el Producto \"" + producto.nombre + "\" al Carrito!", null, "Carrito"); */
    }
}

function* generarPedidoCarritoSaga(action) {
    try {
        const response = yield call([mockAPI, mockAPI.post], "/pedidos", action.payload);
        yield put(GENERAR_PEDIDO_CARRITO_EXITO_ACTION(response.data));
    } catch (error) {
        yield put(GENERAR_PEDIDO_CARRITO_ERROR_ACTION(error));
        modalService.mostrarModal("No se pudo generar el Pedido!", null, "Error");
    }
}

// ---- Watchers ----

function* watchProductos() {
    yield takeEvery(OBTENER_PRODUCTOS, obtenerProductosSaga);
    yield takeEvery(GUARDAR_ITEM, guardarItemSaga);
    yield takeEvery(EDITAR_ITEM, editarItemSaga);
    yield takeEvery(ELIMINAR_ITEM, eliminarItemSaga);
}

function* watchCarrito() {
    yield takeEvery(AGREGAR_PRODUCTO_CARRITO, agregarProductoAlCarritoSaga);
    yield takeEvery(GENERAR_PEDIDO_CARRITO, generarPedidoCarritoSaga);
}

export default function* rootSaga() {
    yield all([
        watchProductos(),
        watchCarrito()
    ]);
}
