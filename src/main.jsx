import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom"
import './index.css'
import App from './App.jsx'
import CartContextProvider from './components/Context/CartContext.jsx'

createRoot(document.getElementById('root')).render(<CartContextProvider><BrowserRouter><App /></BrowserRouter></CartContextProvider>)
