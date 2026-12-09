import { useContext } from "react";
import { AudioPlayerContext } from "../context/AudioPlayerContext";

function useAudioPlayer() {
    const context = useContext(AudioPlayerContext);

    if (!context) {
        throw new Error(
            "useAudioPlayer debe utilizarse dentro de AudioPlayerProvider"
        );
    }

    return context;
}

export default useAudioPlayer;