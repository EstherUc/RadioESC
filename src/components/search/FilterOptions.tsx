import type { IFilterOption } from "../../types/filterTypes";
import "../../styles/search/FilterOptions.css";


interface IFilterOptionsProps{
    options: IFilterOption[];
    selectedValue: string;
    onSelect: (value: string) => void;
};


function FilterOptions({ options, selectedValue, onSelect}: IFilterOptionsProps){

    return(
        <div className="filter-options">
            {options.map((option) => (
                <button 
                    className={`filter-options__button ${selectedValue === option.optionValue ? 'filter-options__button--active' : ''}`}
                    type="button"
                    key={option.optionValue}
                    aria-pressed = {selectedValue === option.optionValue}
                    onClick={() => onSelect(option.optionValue)}
                >
                    {option.textLabel}
                </button>
            ))}
        </div>
    );
};


export default FilterOptions;