import { createStore, applyMiddleware } from 'redux';
import createSagaMiddleware from 'redux-saga';
import rootReducer from '../reducers';
import rootSaga from './sagas';

// 1. Crear el middleware de Saga
const sagaMiddleware = createSagaMiddleware();

// 2. Crear el store aplicando el middleware de forma clásica
const store = createStore(rootReducer, applyMiddleware(sagaMiddleware)
);

// 3. Ejecutar la Saga (Obligatorio hacerlo después de crear el store)
sagaMiddleware.run(rootSaga);

export default store;