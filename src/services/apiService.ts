import {consoleLog,consoleError} from "./logService";
import { API_URL } from "../config/constantes";


export interface IData{
    stationuuid: string;
    name: string;
    tags: string;
    country: string;
    countrycode: string;
    language: string;
    languagecode: string;
    votes: number;
    url: string;
    url_resolved : string    /* usar está antes que homepage */
    homepage: string;
    favicon: string;
}



async function fetchRadios(signal: AbortSignal){
    try {
        const result = await fetch(API_URL+"/json/stations",{signal:signal});
        if(!result.ok){
            throw new Error("La respuesta ha sido fallida");
        }
        const datos: IData[] = await result.json();
        consoleLog(datos); //HACK
        return {
            data: datos,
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