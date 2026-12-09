import styles from "./ClearFiltersButton.module.css";
import escoba from "../../../assets/icons/escoba.png";

interface IClearFiltersButtonProps{
    count: number;
    onClick: () => void;
}


function ClearFiltersButton({count, onClick}: IClearFiltersButtonProps){
     
    return(
        <button 
            className={styles["clear-filters-button"]}
            type="button"
            onClick={onClick}
        >
            <img
                className={styles["clear-filters-button__icon"]}
                src={escoba}
                alt=""
                width={18}
                height={18}
                aria-hidden="true"
            />
            <span className={styles["clear-filters-button__text"]}>
                Limpiar filtros ({count})
            </span>
        </button>
    );
};



export default ClearFiltersButton;