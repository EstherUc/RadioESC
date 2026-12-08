import styles from "./Cards.module.css";
import { useState,useEffect } from 'react'
import { consoleLog } from '../services/logService'
import { fetchRadios } from '../services/apiService';
import type { IData, IFilters } from '../services/apiService';
import type { SortOrder } from '../types/filterTypes';

import Card from '../components/station/Card';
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

    //Acceso al reproductor compartido
    const {
      currentStation, 
      isPlaying, 
      play, 
      pause, 
      resume
    } = useAudioPlayer();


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
  
    },[filters, stations]); //se ejecuta cuando cambian los filtros
  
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


    const stationList = stations ?? radios;

    if(!stations && loading){
      return(
        <p className="loading">Cargando Radios...</p>
      )
    }
    if(!stations && error){
      return(
        <p className="error">Error: {error}</p>
      )
    }
    if (stationList.length === 0) {
      return (
        <p className="no_radios">No hay radios</p>
      )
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
                tags={station.tags}
                country={station.country}
                votes={station.votes}
                isPlaying={
                  currentStation?.stationuuid === station.stationuuid && isPlaying
                }
                onPlay={() => handlePlay(station)}
                onPause={pause}
            />
        ))}
        </div>
    )
}

export default Cards;