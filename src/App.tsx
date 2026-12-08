import { useState,useEffect } from 'react';
import { consoleLog } from './services/logService'
import { fetchRadios } from './services/apiService';
import type { IData, IFilters } from './services/apiService';
import Navbar from './components/Navbar';
import { FavoriteProvider } from './context/favoritesContext'
import Favorites from './pages/Favorites';
import Home from './pages/Home';

function App() {

  const [radios, setRadios] = useState<IData[]>([]);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState<string | null>(null);
  //const [filters, setFilters] = useState<IFilters>({});

  // HACK - es para pruebas
  const [filters, setFilters] = useState<IFilters>({
    tag: "rock",
    countrycode: "ES",
    language: "spanish"
});
  const [page, setPage] = useState<string>("home");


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

export default App;
