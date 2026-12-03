import lupa from '../../assets/icons/lupa.png'; 

function SearchBar(){

    return (
        <div className="search-bar">
            <img className="search-icon" src={lupa} alt="" width={25} height={25}  />
            <input type="search" placeholder="Buscar una emisora..." aria-label="Buscar una emisora" />
        </div>
    )
}


export default SearchBar;