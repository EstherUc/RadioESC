import styles from "./Card.module.css";

import RadioImage from "./RadioImage";
import RadioInfo from "./RadioInfo";
import PlayButton from "./PlayButton";

interface CardProps{
    stationuuid: string;
    favicon: string;
    name: string;
    tags: string;
    country: string;
    votes: number;
    url_resolved: string,
    isPlaying: boolean;
    onPlay: (url:string) => void;
    onPause: () => void;
}

function Card({stationuuid, favicon, name, tags, country, votes, url_resolved, isPlaying, onPlay, onPause}: CardProps){
        
    return(
        <div className={styles.card}>
            <RadioImage
                favicon={favicon}
                name={name}
            />
            
            <div className={styles.info}>
                <RadioInfo
                    name={name}
                    tags={tags}
                    country={country}
                    votes={votes}
                />
            </div>

            <PlayButton
                url_resolved={url_resolved}
                isPlaying={isPlaying}
                onPlay={onPlay}
                onPause={onPause}
            />
        </div>
    );
}

export default Card;