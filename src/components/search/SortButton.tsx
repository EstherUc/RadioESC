
import type { SortOrder } from "../../types/filterTypes";


interface ISortButtonProps{
    sortOrder: SortOrder;
    onClick: () => void;
}



function SortButton({sortOrder, onClick}: ISortButtonProps){

    return(
        <button 
            className="sort-button"
            type="button"
            onClick={onClick}
        >
            {sortOrder === "desc" ? '+ votadas' : '- votadas'}
        </button>
    );
};



export default SortButton;