import styles from "./PlayButton.module.css";

interface PlayButtonProps{
    isPlaying: boolean;
    onPlay: () => void;
    onPause: () => void;
}

function PlayButton({isPlaying, onPlay, onPause}:PlayButtonProps){

    const handleClick = () =>{
        if (isPlaying) {
            onPause();
        }else{
            onPlay();
        }
    };

    return(
        <button 
            type= "button"
            className={`${styles.play__button} ${isPlaying ? styles.play__button_pause : ""}`}
            onClick={handleClick}
            aria-label={isPlaying ? "Pausar emisora" : "Reproducir emisora"}
            title={isPlaying ? "Pausar": "Reproducir"}
        >
        {isPlaying? "⏸ Pausar" : "▶ Reproducir"}
        </button>

    );
}

export default PlayButton;