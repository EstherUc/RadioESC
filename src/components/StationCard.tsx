import StationImage from "./StationImage";
import StationInfo from "./StationInfo";

interface StationCardProps{
    stationuuid: string;
    favicon: string;
    name: string;
    tags: string;
    country: string;
    votes: number;
}

function StationCard({stationuuid, favicon, name, tags, country, votes}: StationCardProps){
    return(
        <div className="station_card" key={stationuuid}>
            <StationImage
            favicon={favicon}
            name={name}
            />
            
            <StationInfo
            name={name}
            tags={tags}
            country={country}
            votes={votes}
            />
        </div>
    );
}

export default StationCard;