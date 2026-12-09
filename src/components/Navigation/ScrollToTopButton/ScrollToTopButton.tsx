import styles from "./ScrollToTopButton.module.css";

function ScrollToTopButton() {

    const handleScrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    return (
        <button
            className={styles["scroll-to-top-button"]}
            type="button"
            onClick={handleScrollToTop}
            aria-label="Volver arriba"
            title="Volver arriba"
        >
            ↑
        </button>
    );
}

export default ScrollToTopButton;