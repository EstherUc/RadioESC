import styles from "./Header.module.css";
import AudioPlayer from "../player/AudioPlayer";

function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.header__logo}>
                <h1>RadioESC</h1>
            </div>

            <div className={styles.header__player}>
                <AudioPlayer />
            </div>
        </header>
    );
}

export default Header;