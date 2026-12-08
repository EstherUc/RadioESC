import Cards from "./Cards";
import useFavorites from "../hooks/useFavorites";


function Favorites(){
    const { favorites } = useFavorites();

    // if (favorites.length === 0) {
    //   return (
    //     <p className="no_favorites">Todavía no tienes emisoras favoritas</p>
    //   )
    // }

    return(
        <Cards stations={favorites} />
    );
}

export default Favorites;
