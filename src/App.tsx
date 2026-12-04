import { useState,useEffect } from 'react'
import { consoleLog } from './services/logService'
import { fetchRadios } from './services/apiService';
import type { IData } from './services/apiService';

import StationCard from './components/StationCard';

function App() {

  const [radios, setRadios] = useState<IData[]>([]);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState<string | null>(null);


  useEffect(()=>{
    const controller = new AbortController();

    const getRadiosFromApi = async()=>{
      const result = await fetchRadios(controller.signal);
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
  },[]);

 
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

  return (
  <>
    <div className="station_list">
      {radios.map((station) => (
          <StationCard
            stationuuid={station.stationuuid} 
            favicon={station.favicon}
            name={station.name}
            tags={station.tags}
            country={station.country}
            votes={station.votes}
          />
      ))}
    </div>
  </>
  )
}

export default App
