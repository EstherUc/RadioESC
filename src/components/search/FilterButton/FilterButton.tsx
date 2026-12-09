import arrowDown from '../../../assets/icons/flecha_abajo.png';
import styles from "./FilterButton.module.css";

interface IFilterButtonProps{
    label: string;
    isOpen: boolean; //si el panel está abierto
    hasSelection: boolean; //si hay una opción seleccionada en esa categoria
    onClick: () => void;
}


function FilterButton({label, isOpen, hasSelection, onClick}:IFilterButtonProps){

    return(
        
        <button 
            className={` ${styles["filter-button"]} ${isOpen ? styles["filter-button--active"] : ''} ${hasSelection ? styles["filter-button--selected"] : ''}`}
            type="button"
            onClick={onClick}
            aria-expanded={isOpen}
        >
            {hasSelection && (
                <span className={styles["filter-button__indicator"]} aria-hidden="true">
                    ✓
                </span>
            )}
            {label}
            <img className={styles["filter-button__arrow"]} src={arrowDown} alt="" width={15} height={15} />
        </button>
    );
}


export default FilterButton;