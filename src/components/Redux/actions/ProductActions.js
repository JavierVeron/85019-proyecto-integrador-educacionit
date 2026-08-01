import { EDITAR_ITEM, EDITAR_ITEM_EXITO, ELIMINAR_ITEM, ELIMINAR_ITEM_EXITO, GUARDAR_ITEM, GUARDAR_ITEM_EXITO, OBTENER_PRODUCTOS, OBTENER_PRODUCTOS_EXITO } from "../types/ProductTypes";

export const OBTENER_PRODUCTOS_ACTION = {type:OBTENER_PRODUCTOS};
export const OBTENER_PRODUCTOS_EXITO_ACTION = (productos) => ({type:OBTENER_PRODUCTOS_EXITO, payload:productos});
export const GUARDAR_ITEM_ACTION = (producto) => ({type:GUARDAR_ITEM, payload:producto});
export const GUARDAR_ITEM_EXITO_ACTION = (producto) => ({type:GUARDAR_ITEM_EXITO, payload:producto});
export const EDITAR_ITEM_ACTION = (producto) => ({type:EDITAR_ITEM, payload:producto});
export const EDITAR_ITEM_EXITO_ACTION = (producto) => ({type:EDITAR_ITEM_EXITO, payload:producto});
export const ELIMINAR_ITEM_ACTION = (producto) => ({type:ELIMINAR_ITEM, payload:producto});
export const ELIMINAR_ITEM_EXITO_ACTION = (id) => ({type:ELIMINAR_ITEM_EXITO, payload:id});
