import { createContext, useEffect, useRef, useState } from "react";
import modalService from "./modalService";

export const ModalContext = createContext();

const ModalContextProvider = ({ children }) => {
    const modalRef = useRef(null);
    const bsModalRef = useRef(null);
    const [titulo, setTitulo] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [onConfirmar, setOnConfirmar] = useState(null);

    useEffect(() => {
        bsModalRef.current = new window.bootstrap.Modal(modalRef.current);
    }, []);

    const mostrarModal = (mensaje, onConfirmar = null, titulo = "Atención") => {
        setTitulo(titulo);
        setMensaje(mensaje);
        setOnConfirmar(() => onConfirmar);
        bsModalRef.current.show();
    }

    useEffect(() => {
        modalService.mostrarModal = mostrarModal;
    }, []);

    const ocultarModal = () => {
        bsModalRef.current.hide();
    }

    const confirmar = () => {
        if (onConfirmar) onConfirmar();
        ocultarModal();
    }

    return (
        <ModalContext.Provider value={{ mostrarModal, ocultarModal }}>
            {children}

            <div className="modal fade" ref={modalRef} tabIndex="-1">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">{titulo}</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button>
                        </div>
                        <div className="modal-body">
                            <p>{mensaje}</p>
                        </div>
                        <div className="modal-footer">
                            {onConfirmar && <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>}
                            <button type="button" className={`btn ${onConfirmar ? "btn-danger" : "btn-primary"}`} onClick={onConfirmar ? confirmar : ocultarModal}>{onConfirmar ? "Confirmar" : "Aceptar"}</button>
                        </div>
                    </div>
                </div>
            </div>
        </ModalContext.Provider>
    )
}

export default ModalContextProvider
