import {consoleLog,consoleError} from "./logService";
import { API_URL, ENDPOINTS } from "../config/constantes";


//Interfaz de las emisoras
export interface IData{
    stationuuid: string;
    name: string;
    tags: string;
    country: string;
    countrycode: string;
    language: string;
    languagecodes: string;
    votes: number;
    url: string;                //url original de reproducción
    url_resolved : string;      //url resuelta de reproducción - PREFERENTE - Utilizamos esta para la reproducción
    homepage: string;           //web oficial de la emisora
    favicon: string;
}

//Interfaz de los filtros
export interface IFilters {
    name?: string;
    tag?: string;
    countrycode?: string;
    language?: string;
}



async function fetchRadios(signal: AbortSignal, filters: IFilters = {}){
    try {

        const url = new URL(API_URL+ENDPOINTS.SEARCH);

        if (filters.name) {
            url.searchParams.set("name", filters.name);
        }

        if (filters.tag) {
            url.searchParams.set("tag", filters.tag);
        }

        if (filters.countrycode) {
            url.searchParams.set("countrycode", filters.countrycode);
        }

        if (filters.language) {
            url.searchParams.set("language", filters.language);
        }

        //Parámetros generales
        url.searchParams.set("limit", "100");
        url.searchParams.set("hidebroken", "true");  //según la API con este parámetro excluye las emisoras que (según última comprobación de ellos) no funcionan correctamente


        const result = await fetch(url,{signal:signal});
        if(!result.ok){
            throw new Error("La respuesta ha sido fallida");
        }
        const datos: IData[] = await result.json();
        
        //excluimos las emisoras que no tienen nombre
        const validRadios = datos.filter( (station) => station.name?.trim() );

        return {
            data: validRadios,
            error: null
        };

    } catch (e) {
        if (e instanceof Error) {
            if(e.name !== "AbortError"){
                consoleError(e);
            }

            return {
                data: [],
                error: {
                    name: e.name,
                    message: e.message
                }
            };
        }

        return {
            data: [],
            error: {
                name: "UnknownError",
                message: "Error desconocido en la API"
            }
        };
    }
}



export {
    fetchRadios
}