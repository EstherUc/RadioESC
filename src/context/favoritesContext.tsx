import { createContext, type ReactNode, } from "react";
import useLocalStorage from "../services/localStorage";
import type { IData } from "../services/apiService";


interface IFavoriteProvider{
    children: ReactNode
}

interface IFavoritesContextType {
  favorites: IData[];
  isFavorite: (stationuuid: IData['stationuuid']) => boolean;
  addFavorite: (station: IData) => void;
  removeFavorite: (stationuuid: IData['stationuuid']) => void;
  toggleFavorite: (station: IData) => void;
}

const FavoriteContext = createContext<IFavoritesContextType | null>(null)


//Valida lo leído de localStorage: descarta lo que no sea emisora y los duplicados por stationuuid
function parseFavorites(datos: unknown): IData[] | null {
    if (!Array.isArray(datos)) {
        return null;
    }
    const vistos = new Set<string>();
    const result: IData[] = [];
    for (const item of datos) {
        if (
            item && typeof item === "object" &&
            typeof item.stationuuid === "string" && item.stationuuid !== "" &&
            typeof item.name === "string" &&
            typeof item.tags === "string" &&
            typeof item.country === "string" &&
            typeof item.votes === "number" &&
            !vistos.has(item.stationuuid)
        ) {
            vistos.add(item.stationuuid);
            result.push(item as IData);
        }
    }
    return result;
}


function FavoriteProvider({ children} : IFavoriteProvider) {
    const [favorites, setFavorites] = useLocalStorage<IData[]>("favorites", [], parseFavorites);

    function isFavorite(stationuuid : IData['stationuuid']) {
        return favorites.some(f => f.stationuuid === stationuuid);
    }
    function addFavorite(element : IData) {
        setFavorites(old => old.some(f => f.stationuuid === element.stationuuid) ? old : [ ...old, element ])
    }
    function removeFavorite(stationuuid : IData['stationuuid']) {
        setFavorites(old => old.filter(f => f.stationuuid !== stationuuid))
    }
    function toggleFavorite(element : IData) {
        if (isFavorite(element.stationuuid)) {
            removeFavorite(element.stationuuid)
        } else {
            addFavorite(element);
        }
    }

    return (
        <FavoriteContext value={{ favorites, addFavorite, removeFavorite, isFavorite, toggleFavorite }}>
            {children}
        </FavoriteContext>
    )
}

export {
    FavoriteContext,
    FavoriteProvider
}
