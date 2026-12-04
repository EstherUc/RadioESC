import RadioImage from "./RadioImage";
import RadioInfo from "./RadioInfo";

interface CardProps{
    stationuuid: string;
    favicon: string;
    name: string;
    tags: string;
    country: string;
    votes: number;
}

function Card({stationuuid, favicon, name, tags, country, votes}: CardProps){
    return(
        <div className="station_card" key={stationuuid}>
            <RadioImage
            favicon={favicon}
            name={name}
            />
            
            <RadioInfo
            name={name}
            tags={tags}
            country={country}
            votes={votes}
            />
        </div>
    );
}

export default Card;