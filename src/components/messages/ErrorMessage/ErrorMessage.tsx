import retry from "../../../assets/icons/reintentar.png";



interface IErrorMessageProps{
    title: string;
    message: string;
    icon: string;
    onRetry?: () => void;
    compact?: boolean;
}


function ErrorMessage({title,message,icon,onRetry, compact = false}: IErrorMessageProps){

    return(

        <div className={`error-message ${compact ? 'error-message--compact' : ''}`} role="alert">

            <img className="error-message__icon" src={icon} alt="icono" width={50} height={50} />
            <h2 className="error-message__title">{title}</h2>
            <p className="error-message__text">{message}</p>
            {onRetry && (
                <button
                    className="error-message__retry-button"
                    type="button"
                    onClick={onRetry}
                >
                    <img
                        className="error-message__retry-icon"
                        src={retry}
                        alt="icono reintentar"
                        width={15}
                        height={15}
                    />
                    Reintentar
                </button>
)}
        </div>

    );

};



export default ErrorMessage;