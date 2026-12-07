import type { SortOrder } from "../../types/filterTypes";
import "../../styles/search/SortButton.css";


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