import loading from "../../../assets/icons/cargando.png";


function LoadingMessage() {
    
    return(
        <div className="loading-message">
            <img className="loading-message__icon" src={loading} alt="icono cargando" width={50} height={50} />
            <h2 className="loading-message__title">Buscando emisoras...</h2>
            <p className="loading-message__text">Estamos sintonizando tu próxima emisora.</p>
        </div>
    );
};



export default LoadingMessage;