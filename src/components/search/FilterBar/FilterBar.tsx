import { COUNTRY_OPTIONS, GENRE_OPTIONS, LANGUAGE_OPTIONS } from "../../../config/constantes";
import type { FilterCategory, SortOrder } from "../../../types/filterTypes";
import { useState } from "react";
import FilterButton from "../FilterButton/FilterButton";
import FilterOptions from "../FilterOptions/FilterOptions";
import SortButton from "../SortButton/SortButton";
import ClearFiltersButton from "../ClearFiltersButton/ClearFiltersButton";
import styles from "./FilterBar.module.css";


interface IFilterBarProps{
    genreValue: string;
    onGenreSelect: (value:string) => void;
    countryValue: string;
    onCountrySelect: (value:string) => void;
    languageValue: string;
    onLanguageSelect: (value: string) => void;
    sortOrder: SortOrder;
    onToggleSort: () => void;
    onClearFilters: () => void;
};



function FilterBar({genreValue, onGenreSelect, countryValue, onCountrySelect, languageValue, onLanguageSelect, sortOrder, onToggleSort, onClearFilters}: IFilterBarProps){

    const [openFilter, setOpenFilter]=useState<FilterCategory | null>(null);  //Guarda qué panel está abierto
    

    const handleToggleFilter = (category: FilterCategory) => {
        setOpenFilter((prevOpenFilter) => prevOpenFilter === category ? null : category );
    }

    const handleClearAndClose = () => {
        onClearFilters();
        setOpenFilter(null);
    };

    const activeFiltersCount = [genreValue, countryValue, languageValue].filter(Boolean).length;



    return(
        <div className={styles["filter-bar"]}>
            <div className={styles["filter-bar__buttons"]}>
                <FilterButton 
                    label = "Género"  
                    isOpen ={openFilter === "genre"} 
                    hasSelection={Boolean(genreValue)}
                    onClick= {() => handleToggleFilter("genre")} 
                />
                <FilterButton 
                    label = "País" 
                    isOpen ={openFilter === "country"} 
                    hasSelection={Boolean(countryValue)}
                    onClick= {() => handleToggleFilter("country")} 
                />
                <FilterButton 
                    label = "Idioma" 
                    isOpen ={openFilter === "language"} 
                    hasSelection={Boolean(languageValue)}
                    onClick= {() => handleToggleFilter("language")} 
                />
                <SortButton 
                    sortOrder = {sortOrder}
                    onClick= {onToggleSort} 
                />
            </div>

            {openFilter === "genre" && (
                <FilterOptions 
                    options= {GENRE_OPTIONS}
                    selectedValue = {genreValue}
                    onSelect = {onGenreSelect}    
                />
            )}

            {openFilter === "country" && (
                <FilterOptions 
                    options= {COUNTRY_OPTIONS}
                    selectedValue = {countryValue}
                    onSelect = {onCountrySelect}    
                />
            )}

            {openFilter === "language" && (
                <FilterOptions 
                    options= {LANGUAGE_OPTIONS}
                    selectedValue = {languageValue}
                    onSelect = {onLanguageSelect}    
                />
            )}

            {activeFiltersCount>0 && (
                <ClearFiltersButton 
                    count={activeFiltersCount}
                    onClick={handleClearAndClose} 
                />
            )}

        </div>
    );
};



export default FilterBar;
  