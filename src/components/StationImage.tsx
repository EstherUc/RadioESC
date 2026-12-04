import genericImage from "../assets/icons/emisora_generica.png";

interface StationImageProps {
  favicon: string;
  name: string;
}

function StationImage({ favicon, name }: StationImageProps) {

  return (
    <img src={favicon || genericImage} alt={`Emisora ${name}`} className="station__image"/>
  );
}

export default StationImage;