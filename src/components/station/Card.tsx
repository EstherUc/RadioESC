import styles from "./Card.module.css";

import RadioImage from "./RadioImage";
import RadioInfo from "./RadioInfo";
import PlayButton from "./PlayButton";
import FavoriteButton from "../favorites/FavoriteButton";
import type { IData } from "../../services/apiService";

interface CardProps{
    favicon: string;
    name: string;
    tags: string;
    country: string;
    votes: number;
    station?: IData;   //si se pasa, se muestra el botón de favoritos
    isPlaying: boolean;
    onPlay: () => void;
    onPause: () => void;
}

function Card({favicon, name, tags, country, votes, station, isPlaying, onPlay, onPause}: CardProps){
        
    return(
        <div className={styles.card}>

            <div className={styles.card__content}>
                <RadioImage
                    favicon={favicon}
                    name={name}
                />
                
                <div className={styles.card__info}>
                    <RadioInfo
                        name={name}
                        tags={tags}
                        country={country}
                        votes={votes}
                    />
                </div>
            </div>

            <div className={styles.card__player}>
                <PlayButton
                    isPlaying={isPlaying}
                    onPlay={onPlay}
                    onPause={onPause}
                />
                {station && <FavoriteButton station={station} />}
            </div>
            
        </div>
    );
}

export default Card;