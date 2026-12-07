import arrowDown from '../../assets/icons/flecha_abajo.png';
import "../../styles/search/FilterButton.css";

interface IFilterButtonProps{
    label: string;
    isOpen: boolean; //si el panel está abierto
    hasSelection: boolean; //si hay una opción seleccionada en esa categoria
    onClick: () => void;
}


function FilterButton({label, isOpen, hasSelection, onClick}:IFilterButtonProps){

    return(
        
        <button 
            className={`filter-button ${isOpen ? 'filter-button--active' : ''} ${hasSelection ? 'filter-button--selected' : ''}`}
            type="button"
            onClick={onClick}
            aria-expanded={isOpen}
        >
            {hasSelection && (
                <span className="filter-button__indicator" aria-hidden="true">
                    ✓
                </span>
            )}
            {label}
            <img className="filter-button__arrow" src={arrowDown} alt="" width={15} height={15} />
        </button>
    );
}


export default FilterButton;