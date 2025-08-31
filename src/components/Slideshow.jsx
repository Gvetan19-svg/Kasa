import { useState } from "react";
import { useParams } from "react-router-dom";
import "../styles/Slideshow.scss";
import logements from "../Logements.json";

const Slideshow = () => {
    const { id } = useParams();
    const logement = logements.find((logement) => logement.id === id);

    const [i, setI] = useState(0);


    const totalSlides = logement.pictures.length;

    const handlePrevious = () => {
        setI((prevI) => (prevI === 0 ? totalSlides - 1 : prevI - 1));
    };

    const handleNext = () => {
        setI((prevI) => (prevI + 1) % totalSlides);
    };

    return (
        <div className="image-container">
            <img src={logement.pictures[i]} alt={logement.title} className="image-bg" />

            {totalSlides > 1 && (
                <>
                    <img onClick={handlePrevious} src="/Vectorgauche.png" alt="Précédent" className="arrow left-arrow" />
                    <img onClick={handleNext} src="/Vectordroit.png" alt="Suivant" className="arrow right-arrow" />
                    <span className="image-index">{i + 1}/{totalSlides}</span>
                </>
            )}
        </div>
    );
};

export default Slideshow;
