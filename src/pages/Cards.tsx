import styles from "./Cards.module.css";
import { useState,useEffect } from 'react'
import { consoleLog } from '../services/logService'
import { fetchRadios } from '../services/apiService';
import type { IData, IFilters } from '../services/apiService';
import type { SortOrder } from '../types/filterTypes';

import Card from '../components/station/Card';
import LoadingMessage from "../components/messages/LoadingMessage/LoadingMessage";
import EmptyMessage from "../components/messages/EmptyMessage/EmptyMessage";
import ErrorMessage from "../components/messages/ErrorMessage/ErrorMessage";
import connectionError from "../assets/icons/error_conexion.png";

import useAudioPlayer from "../hooks/useAudioPlayer";


interface CardsProps{
    filters?: IFilters;
    stations?: IData[];   //si se pasa una lista (p. ej. favoritos) no se piden emisoras a la API
    sortOrder?: SortOrder;
}


function Cards({filters, stations, sortOrder}: CardsProps){
    const [radios, setRadios] = useState<IData[]>([]);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState<string | null>(null);
    const [retryCount, setRetryCount] = useState<number>(0); //para que el useEffect cambie y se ejecute (para el botón Reintentar)

    //Acceso al reproductor compartido
    const {
      currentStation, 
      isPlaying, 
      error: audioError, //recuperamos la propiedad error del contexto y asignamos nombre diferente porque ya hay en cards un error
      play, 
      pause, 
      resume
    } = useAudioPlayer();


    const handleRetry= () => {
      setRetryCount((prevRetryCount) => prevRetryCount +1);
    }


    useEffect(()=>{
      if(stations){
        return;
      }

      const controller = new AbortController();
  
      const getRadiosFromApi = async()=>{
  
        setLoading(true); //activar la carga en cada nueva petición
        setError(null); //limpiar los errores de peticiones anteriores
  
        const result = await fetchRadios(controller.signal, filters);
  
        if(controller.signal.aborted){ //si se ha cancelado la petición salimos sin modificar los estados
          return;
        }
  
        if(result.error){
  
          consoleLog(result);
  
          if(result.error.name !== "AbortError"){
            setError(result.error.message);
          }
        }else{
          setRadios(result.data);
          setError(null);
        }
        setLoading(false);
      }
      const timer = setTimeout(getRadiosFromApi, 400);
      return () => {
        clearTimeout(timer)
        controller.abort()
      };
  
    },[filters, stations, retryCount]); //se ejecuta cuando cambian los filtros, la lista recibida o solicitar un reintento
  
    // Reproducir o reanudar una emisora
    const handlePlay = (station: IData) => {
        if (currentStation?.stationuuid === station.stationuuid) {
            // Si es la misma emisora, reanudamos
            resume();
        } else {
            // Si es otra emisora, iniciamos su reproducción
            play(station);
        }

    };

    //Mostrar máximmo 4 estilos musicales (incluído el del filtro)
    const getVisibleTags = (tags: String, selectedTag?: string):string => {
      const allTags = tags
        .split(",")
        .map(tag => tag.trim())
        .filter(tag => tag != "");

        if (!selectedTag) {
          return allTags.slice(0,4).join (", ");
        }

        const visibleTags = allTags.slice(0,3);

        const normalizedSelectedTag = selectedTag.trim().toLowerCase();

        const alreadyIncluded = visibleTags.some(
          tag => tag.toLowerCase() === normalizedSelectedTag
        );

        if (!alreadyIncluded) {
          visibleTags.push(selectedTag.trim());
        }
        return visibleTags.join(", ");
    };

    const stationList = stations ?? radios;

    if(!stations && loading){
      return(
        <LoadingMessage />
      );
    }
    if(!stations && error){
      return(
        <ErrorMessage
            title="No se han podido cargar las emisoras"
            message="No hemos podido conectar con el servicio de radio. Por favor, inténtalo de nuevo."
            icon={connectionError}
            onRetry={handleRetry}
        />
      );
    }
    if (stationList.length === 0) {
      return (
        <EmptyMessage
            title={stations
                ? "Todavía no tienes emisoras favoritas"
                : "No se han encontrado emisoras"
            }
            message={stations
                ? "Añade tus emisoras preferidas para encontrarlas aquí."
                : "Prueba con otros términos de búsqueda o modifica los filtros seleccionados."
            }
        />
      );
    }

    const sortedRadios = sortOrder
    ? [...stationList].sort((a, b) =>
        sortOrder === "desc" ? b.votes - a.votes : a.votes - b.votes
    )
    : stationList;


    return(
        <div className={styles.station_list}>
        {sortedRadios.map((station) => (
            <Card 
                key={station.stationuuid} //Identifica la radio en la lista de radios
                station={station}
                favicon={station.favicon}
                name={station.name}
                tags={getVisibleTags(station.tags, filters?.tag)}
                country={station.country}
                votes={station.votes}
                isPlaying={
                  currentStation?.stationuuid === station.stationuuid && isPlaying
                }
                playbackError={
                    currentStation?.stationuuid === station.stationuuid
                        ? audioError
                        : null
                }
                onPlay={() => handlePlay(station)}
                onPause={pause}
            />
        ))}
        </div>
    )
}

export default Cards;