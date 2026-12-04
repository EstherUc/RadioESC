import { useState,useEffect } from 'react';
import { consoleLog } from './services/logService'
import { fetchRadios } from './services/apiService';
import type { IData } from './services/apiService';
import Navbar from './components/Navbar';
import { FavoriteProvider } from './context/favoritesContext'
import Favorites from './pages/Favorites';
import Home from './pages/Home';

function App() {

  const [radios, setRadios] = useState<IData[]>([]);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState<string | null>(null);
  const [page, setPage] = useState<string>("home");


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

  let body = <Home />
  if (page === "favorites") {
    body = <Favorites />
  }

 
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
      <FavoriteProvider>
        <Navbar page={page} onPageChange={setPage} />
        {body}
      </FavoriteProvider>
  )
}

export default App
