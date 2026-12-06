import styles from "./RadioImage.module.css";
import genericImage from "../../assets/icons/emisora_generica.png"

interface RadioImageProps {
  favicon: string;
  name: string;
}

function RadioImage({ favicon, name }: RadioImageProps) {

  //Devuelve la imagen genérica cuando la url del favicon exite pero no se puede cargar
  const handleImageError = (event: React.SyntheticEvent<HTMLImageElement>) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = genericImage;
  };

  return (
    <img 
      src={favicon || genericImage} 
      alt={`Emisora ${name}`} 
      className={styles.radio__image}
      onError={handleImageError}
    />
  );
}

export default RadioImage;