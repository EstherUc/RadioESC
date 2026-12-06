interface RadioInfoProps{
    name: string;
    tags: string;
    country: string;
    votes: number;
}

function RadioInfo({ name, tags, country, votes }: RadioInfoProps) {
    return(
        <div className="station_info">
            <h1 className="station__name">{name}</h1>
            <p className="station__country">{country}</p>
            <p className="station__tags">{tags}</p>
            <p className="station__votes">Votos: {votes}</p>
        </div>
    );
}

export default RadioInfo;