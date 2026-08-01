import { combineReducers } from "redux";
import ProductReducer from "./ProductReducer";
import CartReducer from "./CartReducer";

const rootReducer = combineReducers({productos:ProductReducer, carrito:CartReducer});

export default rootReducer;