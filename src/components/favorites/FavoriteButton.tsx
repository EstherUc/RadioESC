import styles from "./FavoriteButton.module.css";
import type { IData } from "../../services/apiService";
import useFavorites from "../../hooks/useFavorites";

interface FavoriteButtonProps{
    station: IData;
}

function FavoriteButton({station}: FavoriteButtonProps){
    const { isFavorite, toggleFavorite } = useFavorites();
    const favorite = isFavorite(station.stationuuid);

    return(
        <button
            type="button"
            className={`${styles.favorite__button} ${favorite ? styles.favorite__button_active : ""}`}
            onClick={() => toggleFavorite(station)}
            aria-pressed={favorite}
            aria-label={favorite ? "Quitar de favoritos" : "Añadir a favoritos"}
            title={favorite ? "Quitar de favoritos" : "Añadir a favoritos"}
        >
        {favorite ? "♥ Quitar de favoritos" : "♡ Añadir a favoritos"}
        </button>
    );
}

export default FavoriteButton;
