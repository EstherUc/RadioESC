import { GENRE_OPTIONS } from "../../config/constantes";
import type { FilterCategory } from "../../types/filterTypes";
import { useState } from "react";
import FilterButton from "./FilterButton";
import FilterOptions from "./FilterOptions";
import "../../styles/search/FilterBar.css";


interface IFilterBarProps{
    genreValue: string;
    onGenreSelect: (value:string) => void;
};



function FilterBar({genreValue, onGenreSelect}: IFilterBarProps){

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

        </div>
    );
};



export default FilterBar;
  