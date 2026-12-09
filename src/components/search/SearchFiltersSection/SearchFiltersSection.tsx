import SearchBar from "../SearchBar/SearchBar";
import FilterBar from "../FilterBar/FilterBar";
import DancingStickman from "../../DancingStickman/DancingStickman";
import type { SortOrder } from "../../../types/filterTypes";
import styles from "./SearchFiltersSection.module.css";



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
    //Botón Idioma
    languageValue: string;
    onLanguageSelect: (value: string) => void;
    //Botón +/- votadas
    sortOrder: SortOrder;
    onToggleSort: () => void;
    //Limpiar filtros
    onClearFilters: ()=> void;
};


function SearchFiltersSection({searchValue, onSearch, genreValue, onGenreSelect, countryValue, onCountrySelect, languageValue, onLanguageSelect, sortOrder, onToggleSort, onClearFilters}: ISearchFiltersSectionProps){
    
    return(
        <section className={styles["search-filters-section"]}>
            <SearchBar
                searchValue={searchValue}
                onSearch={onSearch}
            />
            <DancingStickman />
            <FilterBar 
                genreValue={genreValue}  
                onGenreSelect={onGenreSelect}     
                countryValue={countryValue}  
                onCountrySelect={onCountrySelect}
                languageValue={languageValue}  
                onLanguageSelect={onLanguageSelect}
                sortOrder = {sortOrder}
                onToggleSort = {onToggleSort}  
                onClearFilters = {onClearFilters}  
            />   
        </section>
    );
}


export default SearchFiltersSection;