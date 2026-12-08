import type { SortOrder } from "../../../types/filterTypes";
import styles from "./SortButton.module.css";


interface ISortButtonProps{
    sortOrder: SortOrder;
    onClick: () => void;
}



function SortButton({sortOrder, onClick}: ISortButtonProps){

    return(
        <button 
            className={styles["sort-button"]}
            type="button"
            onClick={onClick}
        >
            {sortOrder === "desc" ? '+ votadas' : '- votadas'}
        </button>
    );
};



export default SortButton;