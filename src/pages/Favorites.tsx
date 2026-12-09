import Cards from "./Cards";
import useFavorites from "../hooks/useFavorites";
import styles from "./Favorites.module.css";
import DancingStickman from "../components/DancingStickman/DancingStickman";


function Favorites() {
    const { favorites } = useFavorites();

    return (
        <div className={styles.favorites_gap}>
            <Cards stations={favorites} />
            <DancingStickman isFavorites={true} />
        </div>

    );
}

export default Favorites;
