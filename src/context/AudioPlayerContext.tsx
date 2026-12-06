import {createContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { IData } from "../services/apiService";

// Propiedades que compartimos con el resto de componentes
interface AudioPlayerContextProps {
    currentStation: IData | null;
    isPlaying: boolean;
    error: string | null;
    play: (station: IData) => Promise<void>;
    pause: () => void;
    resume: () => Promise<void>;
    stop: () => void;
}

// Propiedades del Provider
interface AudioPlayerProviderProps {
    children: ReactNode;
}

// Creamos el contexto
const AudioPlayerContext = createContext<AudioPlayerContextProps | null>(null);


function AudioPlayerProvider({ children }: AudioPlayerProviderProps) {

    // Referencia al elemento de audio
    const audioRef = useRef<HTMLAudioElement | null>(null);

    // Estados del reproductor
    const [currentStation, setCurrentStation] = useState<IData | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [error, setError] = useState<string | null>(null);


    // Crear el reproductor y gestionar sus eventos
    useEffect(() => {

        const audio = new Audio();

        audioRef.current = audio;

        // Cuando comienza la reproducción
        const handlePlay = () => {
            setIsPlaying(true);
        };

        // Cuando se pausa
        const handlePause = () => {
            setIsPlaying(false);
        };

        // Cuando termina la reproducción
        const handleEnded = () => {
            setIsPlaying(false);
        };

        // Cuando ocurre un error de audio
        const handleError = () => {
            setIsPlaying(false);
            setError("No se ha podido reproducir la emisora.");
        };

        audio.addEventListener("play", handlePlay);
        audio.addEventListener("pause", handlePause);
        audio.addEventListener("ended", handleEnded);
        audio.addEventListener("error", handleError);

        // Limpiar al desmontar el Provider
        return () => {

            audio.pause();
            audio.removeAttribute("src");
            audio.load();

            audio.removeEventListener("play", handlePlay);
            audio.removeEventListener("pause", handlePause);
            audio.removeEventListener("ended", handleEnded);
            audio.removeEventListener("error", handleError);

            audioRef.current = null;
        };

    }, []);


    // Iniciar la reproducción de una emisora
    const play = async (station: IData) => {

        const audio = audioRef.current;

        if (!audio) return;

        // Utilizamos url_resolved y, si está vacía, url
        const audioUrl = (station.url_resolved || station.url || "").trim();

        if (!audioUrl) {
            setError("La emisora no tiene una URL de reproducción.");
            return;
        }

        try {

            setError(null);
            setCurrentStation(station);

            // Detener la reproducción anterior
            audio.pause();

            // Cargar la nueva emisora
            audio.src = audioUrl;
            audio.load();

            // Iniciar reproducción
            await audio.play();

        } catch (err) {

            console.error("Error al reproducir la emisora:", err);

            setIsPlaying(false);
            setError("No se ha podido iniciar la reproducción.");

        }
    };


    // Pausar la reproducción
    const pause = () => {

        audioRef.current?.pause();

    };


    // Reanudar la reproducción
    const resume = async () => {

        const audio = audioRef.current;

        if (!audio || !audio.src) return;

        try {

            setError(null);
            await audio.play();

        } catch (err) {

            console.error("Error al reanudar la reproducción:", err);

            setError("No se ha podido reanudar la reproducción.");

        }
    };


    // Detener la reproducción
    const stop = () => {

        const audio = audioRef.current;

        if (!audio) return;

        audio.pause();
        audio.currentTime = 0;
        audio.removeAttribute("src");
        audio.load();

        setCurrentStation(null);
        setIsPlaying(false);
        setError(null);

    };


    return (
        <AudioPlayerContext.Provider
            value={{
                currentStation,
                isPlaying,
                error,
                play,
                pause,
                resume,
                stop
            }}
        >
            {children}
        </AudioPlayerContext.Provider>
    );

}

export {
    AudioPlayerContext,
    AudioPlayerProvider
}