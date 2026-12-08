import loading from "../../../assets/icons/cargando.png";
import styles from "./LoadingMessage.module.css";


function LoadingMessage() {
    
    return(
        <div className={styles["loading-message"]} >
            <img className={styles["loading-message__icon"]} src={loading} alt="icono cargando" width={50} height={50} />
            <h2 className={styles["loading-message__title"]} >Buscando emisoras...</h2>
            <p className={styles["loading-message__text"]} >Estamos sintonizando tu próxima emisora.</p>
        </div>
    );
};



export default LoadingMessage;