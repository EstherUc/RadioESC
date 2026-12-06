import styles from "./Cards.module.css";
import { useState,useEffect } from 'react'
import { consoleLog } from '../services/logService'
import { fetchRadios } from '../services/apiService';
import type { IData, IFilters } from '../services/apiService';

import Card from '../components/station/Card';


interface CardsProps{
    filters: IFilters;

}


function Cards({filters}: CardsProps){
    const [radios, setRadios] = useState<IData[]>([]);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState<string | null>(null);

    useEffect(()=>{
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
      getRadiosFromApi();
  
      return ()=> controller.abort();
  
    },[filters]); //se ejecuta cuando cambian los filtros
  
   
   if(loading){
      return(
        <p className="loading">Cargando Radios...</p>
      )
    }
    if(error){
      return(
        <p className="error">Error: {error}</p>
      )
    }
    if (radios.length === 0) {
      return (
        <p className="no_radios">No hay radios</p>
      )
    }

    return(
        <div className={styles.station_list}>
        {radios.map((station) => (
            <Card 
                key={station.stationuuid}
                stationuuid={station.stationuuid} 
                favicon={station.favicon}
                name={station.name}
                tags={station.tags}
                country={station.country}
                votes={station.votes}
                url_resolved={station.url_resolved}
                isPlaying={false}
                onPlay={(url) => {
                    console.log("Iniciando reproducción:", station.name);
                    console.log("URL del audio:", url);
                }}
                onPause={() => {
                    console.log("Pausando reproducción:", station.name);
                }}
            />
        ))}
        </div>
    )
}

export default Cards;