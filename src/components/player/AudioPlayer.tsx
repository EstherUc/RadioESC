import styles from "./AudioPlayer.module.css";
import useAudioPlayer from "../../hooks/useAudioPlayer";
import genericImage from "../../assets/icons/emisora_generica.png";
import noRadioSelected from "../../assets/icons/emisora_generica3.png";

function AudioPlayer() {

    const {
        currentStation,
        isPlaying,
        error,
        pause,
        resume,
        stop
    } = useAudioPlayer();


    {/* Si no hay ninguna emisora seleccionada */}
    const hasStation = currentStation !== null;

    {/* Si no se puede cargar la imagen de la emisora */}
    const handleImageError = (event: React.SyntheticEvent<HTMLImageElement>) => {
        event.currentTarget.onerror = null;
        event.currentTarget.src = genericImage;
    };

    return (
        <div className={styles.audio_player}>

            {/* Información de la emisora */}
            <div className={styles.audio_player__info}>

                <img
                    src={hasStation? (currentStation.favicon || genericImage) : noRadioSelected}
                    alt={currentStation ? `Emisora ${currentStation.name}` : "Imagen genérica"}
                    className={styles.audio_player__image}
                    onError={hasStation? handleImageError: undefined}
                />

                <div className={styles.audio_player__details}>

                    <p className={styles.audio_player__name}>
                        {currentStation?.name || "Ninguna emisora seleccionada"}
                    </p>

                    {hasStation && (
                        <p className={styles.audio_player__status}>
                            {isPlaying ? "Reproduciendo" : "En pausa"}
                        </p>
                    )}
                </div>

            </div>

            {/* Controles */} 
            <div className={styles.audio_player__controls}>

                <button
                    type="button"
                    onClick={isPlaying ? pause : resume}
                    disabled={!hasStation}
                    aria-label={isPlaying ? "Pausar" : "Reanudar"}
                    title={isPlaying ? "Pausar" : "Reanudar"}
                >
                    {isPlaying ? "⏸" : "▶"}
                </button>

                <button
                    type="button"
                    onClick={stop}
                    disabled={!hasStation}
                    aria-label="Detener reproducción"
                    title="Detener"
                >
                    ⏹
                </button>

            </div>


            {/* Mensaje de error */}
            {error && (
                <p className={styles.audio_player__error}>
                    {error}
                </p>
            )}

        </div>
    );

}

export default AudioPlayer;