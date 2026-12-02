import { ENVIRONMENT } from "../config/constantes";

export function consoleLog(text: unknown){
    if(ENVIRONMENT === "development"){
        console.log(text);
    }
}

export function consoleError(text: unknown){
    if(ENVIRONMENT === "development"){
        console.error(text);
    }
}