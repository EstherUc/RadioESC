import {consoleLog,consoleError} from "./logService";
import { API_URL } from "../config/constantes";


interface IData{
    id: string;
    name: string;
    tags: string;
    country: string;
    conuntrycode: string;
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
        const datos: IData = await result.json();
        consoleLog(datos);
        return datos;
    } catch (e) {
        if (e instanceof Error) {
            consoleError(e);

            return {
                error: {
                    name: e.name,
                    message: e.message
                }
            };
        }
    }
}



export {
    fetchRadios
}