import styles from "./RadioInfo.module.css";

interface RadioInfoProps{
    name: string;
    tags: string;
    country: string;
    votes: number;
}

function RadioInfo({ name, tags, country, votes }: RadioInfoProps) {
    const displayName = name.length>20 ? name.substring(0,20) + "..." : name;
    
    return(
        <div className={styles.station_info}>
            <h2 className="station__name" title= {name}>{displayName}</h2>
            <h3 className="station__country">{country}</h3>

            {tags.trim() !== "" && (
                <div className={styles.station__tags}>
                    {tags}
                </div>
            )}

            <p className="station__votes">{votes} votos</p>
        </div>
    );
}

export default RadioInfo;