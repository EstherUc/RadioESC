interface RadioInfoProps{
    name: string;
    tags: string;
    country: string;
    votes: number;
}

function RadioInfo({ name, tags, country, votes }: RadioInfoProps) {
    return(
        <div className="station_info">
            <p className="station__name">{name}</p>
            <p className="station__tags">{tags}</p>
            <p className="station__country">{country}</p>
            <p className="station__votes">Votos: {votes}</p>
        </div>
    );
}

export default RadioInfo;