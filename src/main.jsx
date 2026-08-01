import './index.css'
import App from './App.jsx'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom"
import { Provider } from 'react-redux'
import store from './components/Redux/sagas/index.js'
import ModalContextProvider from './components/Context/ModalContext.jsx'

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <ModalContextProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ModalContextProvider>
  </Provider>
)
