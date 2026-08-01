// Puente para poder invocar el Modal de ModalContext desde código que no es
// un componente de React (por ejemplo, las sagas de Redux). ModalContextProvider
// registra la función real de mostrarModal apenas se monta.
const modalService = {
    mostrarModal: (mensaje, onConfirmar = null, titulo = "Atención") => {
        console.warn(`[Modal no disponible] ${titulo}: ${mensaje}`);
    }
};

export default modalService;
