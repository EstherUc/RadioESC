import styles from "./PlayButton.module.css";

interface PlayButtonProps{
    url_resolved: string;
    isPlaying: boolean;
    onPlay: (url: string) => void;
    onPause: () => void;
}

function PlayButton({url_resolved, isPlaying, onPlay, onPause}:PlayButtonProps){

    const handleClick = () =>{
        if (isPlaying) {
            onPause();
        }else{
            onPlay(url_resolved);
        }
    };

    return(
        <button 
            type= "button"
            className={styles.play__button}
            onClick={handleClick}
            aria-label={isPlaying ? "Pausar emisora" : "Reproducir emisora"}
            title={isPlaying ? "Pausar": "Reproducir"}
        >
        {isPlaying? "⏸" : "▶"}
        </button>

    );
}

export default PlayButton;