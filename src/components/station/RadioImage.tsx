import genericImage from "../../assets/icons/emisora_generica.png"

interface RadioImageProps {
  favicon: string;
  name: string;
}

function RadioImage({ favicon, name }: RadioImageProps) {

  return (
    <img src={favicon || genericImage} alt={`Emisora ${name}`} className="station__image"/>
  );
}

export default RadioImage;