import { useState } from 'react'
import { type IFilters } from '../services/apiService';
import type { SortOrder } from '../types/filterTypes';

import Cards from "./Cards";
import SearchFiltersSection from '../components/search/SearchFiltersSection/SearchFiltersSection';


function Home(){
    const [filters, setFilters] = useState<IFilters>({});
    const [sortOrder, setSortOrder] = useState<SortOrder>("desc");

    const handleSearch = (value: string) => {
        setFilters((prevFilters) => ({...prevFilters, name: value}));
    };


    const handleGenreSelect = (value: string) => {
        setFilters((prevFilters) => ({...prevFilters, tag: value === prevFilters.tag ? '' : value}));
    };


    const handleCountrySelect = (value: string) => {
        setFilters((prevFilters) => ({...prevFilters, countrycode: value === prevFilters.countrycode ? '' : value}));
    };


    const handleLanguageSelect = (value: string) => {
        setFilters((prevFilters) => ({...prevFilters, language: value === prevFilters.language ? '' : value}));
    };


    const handleToggleSort = () => {
        setSortOrder((prevSortOrder) => prevSortOrder === "desc" ? "asc" : "desc" );
    };


    const handleClearFilters = () => {
        setFilters((prevFilters) => ({...prevFilters, tag:"", countrycode:"", language:"" }));
    };



    return(
        <>
        
            <SearchFiltersSection 
                searchValue={filters.name ?? ""}
                onSearch={handleSearch}
                genreValue={filters.tag ?? ""}
                onGenreSelect={handleGenreSelect}
                countryValue={filters.countrycode ?? ""}
                onCountrySelect={handleCountrySelect}
                languageValue={filters.language ?? ""}
                onLanguageSelect={handleLanguageSelect}
                sortOrder={sortOrder}
                onToggleSort={handleToggleSort}
                onClearFilters={handleClearFilters}
            />

            <Cards 
                filters={filters}
                sortOrder={sortOrder}
            />

        </>

    );
}

export default Home;
