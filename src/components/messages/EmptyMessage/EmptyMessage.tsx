import no_result from "../../../assets/icons/sin_resultados.png";
import styles from "./EmptyMessage.module.css";


interface IEmptyMessageProps{
    title: string;
    message: string;
}


function EmptyMessage({title, message}: IEmptyMessageProps){
    
    return(
        <div className={styles["empty-message"]} >
            <img className={styles["empty-message__icon"]} src={no_result} alt="icono sin resultados" width={50} height={50} />
            <h2 className={styles["empty-message__title"]} >{title}</h2>
            <p className={styles["empty-message__text"]} >{message}</p>
        </div>
    );
};




export default EmptyMessage;