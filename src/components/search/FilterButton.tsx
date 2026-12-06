import arrowDown from '../../assets/icons/flecha_abajo.png';
import "../../styles/search/FilterButton.css";

interface IFilterButtonProps{
    label: string;
    isOpen: boolean;
    onClick: () => void;
}


function FilterButton({label, isOpen, onClick}:IFilterButtonProps){

    return(
        
        <button 
            className={`filter-button ${isOpen ? 'filter-button--active' : ''}`}
            type="button"
            onClick={onClick}
            aria-expanded={isOpen}
        >
            {label}
            <img className="filter-button__arrow" src={arrowDown} alt="" width={15} height={15} />
        </button>
    );
}


export default FilterButton;