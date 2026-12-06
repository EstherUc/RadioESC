import { COUNTRY_OPTIONS, GENRE_OPTIONS, LANGUAGE_OPTIONS } from "../../config/constantes";
import type { FilterCategory } from "../../types/filterTypes";
import { useState } from "react";
import FilterButton from "./FilterButton";
import FilterOptions from "./FilterOptions";
import "../../styles/search/FilterBar.css";


interface IFilterBarProps{
    genreValue: string;
    onGenreSelect: (value:string) => void;
    countryValue: string;
    onCountrySelect: (value:string) => void;
    languageValue: string;
    onLanguageSelect: (value: string) => void;
};



function FilterBar({genreValue, onGenreSelect, countryValue, onCountrySelect, languageValue, onLanguageSelect}: IFilterBarProps){

    const [openFilter, setOpenFilter]=useState<FilterCategory | null>(null);  //Guarda qué panel está abierto
    

    const handleToggleFilter = (category: FilterCategory) => {
        setOpenFilter((prevOpenFilter) => prevOpenFilter === category ? null : category );
    }



    return(
        <div className="filter-bar">
            <div className="filter-bar__buttons">
                <FilterButton 
                    label = "Género"  
                    isOpen ={openFilter === "genre"} 
                    onClick= {() => handleToggleFilter("genre")} 
                />
                <FilterButton 
                    label = "País" 
                    isOpen ={openFilter === "country"} 
                    onClick= {() => handleToggleFilter("country")} 
                />
                <FilterButton 
                    label = "Idioma" 
                    isOpen ={openFilter === "language"} 
                    onClick= {() => handleToggleFilter("language")} 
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

        </div>
    );
};



export default FilterBar;
  