import lupa from '../../assets/icons/lupa.png'; 
import '../../styles/search/SearchBar.css'

interface ISearchBarProps{
    searchValue: string;
    onSearch: (value:string) => void;
};


function SearchBar({searchValue, onSearch}: ISearchBarProps){

    return (
        <div className="search-bar">
            <img className="search-bar__icon" src={lupa} alt="" width={25} height={25}  />
            <input 
                type="search"
                className='search-bar__input' 
                placeholder="Buscar una emisora..." 
                aria-label="Buscar una emisora" 
                value={searchValue}
                onChange={(e) => onSearch(e.target.value)}
            />

        </div>
    )
}


export default SearchBar;
