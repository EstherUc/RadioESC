interface StationInfoProps{
    name: string;
    tags: string;
    country: string;
    votes: number;
}

function StationInfo({ name, tags, country, votes }: StationInfoProps) {
    return(
        <div className="station_info">
            <p className="station__name">{name}</p>
            <p className="station__tags">{tags}</p>
            <p className="station__country">{country}</p>
            <p className="station__votes">Votos: {votes}</p>
        </div>
    );
}

export default StationInfo;