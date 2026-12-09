import stickman from "../../assets/icons/stickman_bailando.gif";
import useAudioPlayer from "../../hooks/useAudioPlayer";
import styles from "./DancingStickman.module.css";



interface IDancingStickmanProps {
    isFavorites?: boolean;
}


function DancingStickman({ isFavorites = false }: IDancingStickmanProps) {

    const { isPlaying } = useAudioPlayer();

    if (!isPlaying) {
        return null;
    }

    return (
        <img
            className={`${styles["dancing-stickman"]} ${isFavorites ? styles["dancing-stickman--favorites"] : ""}`}
            src={stickman}
            width={140}
            height={140}
            alt="Stickman bailando"
            aria-hidden="true"
        />
    );
}

export default DancingStickman;