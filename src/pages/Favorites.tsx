import Cards from "./Cards";
import useFavorites from "../hooks/useFavorites";
import styles from "./Favorites.module.css";


function Favorites() {
    const { favorites } = useFavorites();

    return (
        <div className={styles.favorites_gap}>
            <Cards stations={favorites} />
        </div>

    );
}

export default Favorites;
