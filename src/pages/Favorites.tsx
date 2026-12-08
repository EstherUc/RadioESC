import Cards from "./Cards";
import useFavorites from "../hooks/useFavorites";


function Favorites(){
    const { favorites } = useFavorites();

    return(
        <Cards stations={favorites} />
    );
}

export default Favorites;
