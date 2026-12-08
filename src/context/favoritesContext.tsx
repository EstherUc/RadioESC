import { createContext, type ReactNode, } from "react";
import useLocalStorage from "../hooks/useLocalStorage";


interface IFavoriteProvider{
    children: ReactNode
}

interface IFavorite{
    _id: string
    
}

interface IFavoritesContextType {
  favorites: IFavorite[];
  isFavorite: (id: IFavorite['_id']) => boolean;
  addFavorite: (item: IFavorite) => void;
  removeFavorite: (item: IFavorite) => void;
  toggleFavorite: (item: IFavorite) => void;
}

const FavoriteContext = createContext<IFavoritesContextType | null>(null)


function FavoriteProvider({ children} : IFavoriteProvider) {
    const [favorites, setFavorites] = useLocalStorage<IFavorite[]>("favorites", []);

    function isFavorite(element : IFavorite) {
        console.log("favorites",favorites)
        return favorites.some(f => f._id === element._id);
    }
    function addFavorite(element : IFavorite) {
        if (!isFavorite(element)) {
            setFavorites(old => ([ ...old, element ]))
        }
    }
    function removeFavorite(element : IFavorite) {
        setFavorites(old => old.filter(f => f._id !== element._id))
    }
    function toggleFavorite(element : IFavorite) {
        if (isFavorite(element)) {
            removeFavorite(element)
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