import React, { useState } from "react";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import "../styles/About.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronUp, faChevronDown } from "@fortawesome/free-solid-svg-icons";


const About = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const aboutTab = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    const sections = [
        {
            title: "Fiabilité",
            content:
                "Les annonces postées sur Kasa garantissent une fiabilité totale. Les photos sont conformees aux logements, et toutes les informations sont régulièrement vérifiées par nos équipes.",
        },
        {
            title: "Respect",
            content: "La bienveillance fait partie des valeurs fondatrices de Kasa. Tout comportement discriminatoire ou de perturbation du voisinage entraînera une excusion de notre plateforme",
        },
        {
            title: "Service",
            content:
                "La qualité du service est au coeur de notre engagement chez Kasa. Nous veillons à ce que chaque interaction, que ce soit avec nos hôtes ou nos locataires, soit empreinte de respect et de bienveillance. "
        },
        {
            title: "Sécurité",
            content:
                "La sécurité est la priorité de Kasa. Aussi bien pour nos hôtes que pour les voyageurs, chaque logement correspond aux critères des de sécurité établis par nos servies. En laissant une note aussi bien àl'hôte qu'au locataire, cela permet à nos équipes de vérifier que les standards sont bien respectés. Nous organisons également des atelier sur la domestique pour nos hôtes. " ,
        },
    ];

    return (
        <>
            <div className="bannerDeux"></div>
            <div className="accordion-container">
                {sections.map((section, index) => (
                    <div key={index}>
                        <div
                            className="accordion-header"
                            onClick={() => aboutTab(index)}
                        >
                            <span>{section.title}</span>
                            <span className="icon">
                                <FontAwesomeIcon
                                    icon={
                                        activeIndex === index
                                            ? faChevronUp
                                            : faChevronDown
                                    }
                                />
                            </span>
                        </div>
                        
                            <div 
                            className= {`accordion-panel ${activeIndex === index ? "active" : ""}`}
                           
                            >
                                {section.content}
                            </div> 
                       
                    </div>
                ))}
            </div>
        </>
    );
};

export default About;
