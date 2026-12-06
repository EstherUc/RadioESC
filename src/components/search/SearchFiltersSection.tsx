import SearchBar from "./SearchBar";
import FilterBar from "./FilterBar";
import '../../styles/search/SearchFiltersSection.css';


interface ISearchFiltersSectionProps{
    //Buscador
    searchValue: string;
    onSearch: (value: string) => void;
    //Botón Género
    genreValue: string;
    onGenreSelect: (value: string) => void;
    //Botón País
    countryValue: string;
    onCountrySelect: (value: string) => void;
};


function SearchFiltersSection({searchValue, onSearch, genreValue, onGenreSelect, countryValue, onCountrySelect}: ISearchFiltersSectionProps){
    
    return(
        <section className="search-filters-section">
            <SearchBar
                searchValue={searchValue}
                onSearch={onSearch}
            />
            <FilterBar 
                genreValue={genreValue}  
                onGenreSelect={onGenreSelect}     
                countryValue={countryValue}  
                onCountrySelect={onCountrySelect}     
            />   
        </section>
    );
}


export default SearchFiltersSection;