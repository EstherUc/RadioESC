import styles from "./FavoriteButton.module.css";
import type { IData } from "../../services/apiService";
import useFavorites from "../../hooks/useFavorites";
import radioNormal from "../../assets/icons/radio-normal.svg";
import radioFavorita from "../../assets/icons/radio-favorita.svg";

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
        <img
            className={styles.favorite__icon}
            src={favorite ? radioFavorita : radioNormal}
            alt=""
            aria-hidden="true"
        />
        {/* <span>{favorite ? "Quitar de favoritos" : "Añadir a favoritos"}</span> */}
        </button>
    );
}

export default FavoriteButton;
