
import styles from "./Navbar.module.css";
import logo from "../assets/RadioESC.png";
import radioNormal from "../assets/icons/radio-normal.svg";
import radioFavorita from "../assets/icons/radio-favorita.svg";
import usuario from "../assets/icons/logeado.png";
import useAudioPlayer from "../hooks/useAudioPlayer";

export type Page = "home" | "favorites";

interface INavbar {
    page: Page
    onPageChange: (pageSection: Page) => void

}

function Navbar({ page, onPageChange }: INavbar) {

    //Reproductor compartido (AudioPlayerContext): emisora actual y pausa/reanudación
    const { currentStation, isPlaying, pause, resume } = useAudioPlayer();
    const stationName = currentStation?.name.trim() ?? "";

    return (
        <div className={`${styles.navbar__background}`}>
            <nav className={styles.navbar} aria-label="Navegación principal">
                <button
                    type="button"
                    className={`${styles.navbar__button} ${styles.navbar__logo}`}
                    onClick={() => onPageChange("home")}
                    aria-label="Ir a inicio"
                    aria-current={page === "home" ? "page" : undefined}
                >
                    <img className={styles.navbar__logo_image} src={logo} alt="" />
                </button>

                <div className={styles.navbar__actions}>
                    {currentStation && (
                        <div className={`${styles.navbar__now_playing} ${isPlaying ? styles.navbar__now_playing_playing : styles.navbar__now_playing_paused}`}>
                            <span className={styles.navbar__now_playing_name} title={stationName}>
                                {stationName}
                            </span>
                            <button
                                type="button"
                                className={styles.navbar__now_playing_button}
                                onClick={() => isPlaying ? pause() : resume()}
                                aria-label={isPlaying ? `Pausar ${stationName}` : `Reanudar ${stationName}`}
                                aria-pressed={isPlaying}
                            >
                                {isPlaying ? "⏸" : "▶"}
                            </button>
                        </div>
                    )}

                    <button
                        type="button"
                        className={`${styles.navbar__button} ${page === "favorites" ? styles.navbar__selected : ""}`}
                        onClick={() => onPageChange("favorites")}
                        aria-label="Favoritos"
                        aria-current={page === "favorites" ? "page" : undefined}
                    >
                        <img
                            className={styles.navbar__icon}
                            src={page === "favorites" ? radioFavorita : radioNormal}
                            alt=""
                        />
                    </button>

                    {/* Icono de usuario: solo decorativo, sin acción */}
                    <img className={styles.navbar__user} src={usuario} alt="" aria-hidden="true" />
                </div>
            </nav>
        </div>

    )
}

export default Navbar
