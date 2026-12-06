import { useState } from 'react'
import { type IFilters } from '../services/apiService';

import Cards from "./Cards";
import SearchFiltersSection from '../components/search/SearchFiltersSection';


function Home(){
    const [filters, setFilters] = useState<IFilters>({});

    const handleSearch = (value: string) => {
        setFilters((prevFilters) => ({...prevFilters, name: value}));
    };


    const handleGenreSelect = (value: string) => {
        setFilters((prevFilters) => ({...prevFilters, tag: value === prevFilters.tag ? '' : value}));
    };

    return(
        <>
        
            <SearchFiltersSection 
                searchValue={filters.name ?? ""}
                onSearch={handleSearch}
                genreValue={filters.tag ?? ""}
                onGenreSelect={handleGenreSelect}
            />

            <Cards 
                filters={filters}
            />

        </>

    );
}

export default Home;
