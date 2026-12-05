import SearchBar from "./SearchBar";


interface ISearchFiltersSectionProps{
    searchValue: string;
    onSearch: (value: string) => void;
};


function SearchFiltersSection({searchValue, onSearch}: ISearchFiltersSectionProps){
    
    return(
        <section className="search-filters-section">
            <SearchBar
                searchValue={searchValue}
                onSearch={onSearch}
            />
        </section>
    );
}


export default SearchFiltersSection;