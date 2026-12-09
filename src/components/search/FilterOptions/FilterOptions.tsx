import type { IFilterOption } from "../../../types/filterTypes";
import styles from "./FilterOptions.module.css";


interface IFilterOptionsProps{
    options: IFilterOption[];
    selectedValue: string;
    onSelect: (value: string) => void;
};


function FilterOptions({ options, selectedValue, onSelect}: IFilterOptionsProps){

    return(
        <div className={styles["filter-options"]}>
            {options.map((option) => (
                <button 
                    className={`${styles["filter-options__button"]} ${selectedValue === option.optionValue ? styles["filter-options__button--active"] : ''}`}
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