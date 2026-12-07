
interface IClearFiltersButtonProps{
    count: number;
    onClick: () => void;
}


function ClearFiltersButton({count, onClick}: IClearFiltersButtonProps){
     
    return(
        <button 
            className="clear-filters-button"
            type="button"
            onClick={onClick}
        >
            Limpiar filtros ({count})
        </button>
    );
};



export default ClearFiltersButton;