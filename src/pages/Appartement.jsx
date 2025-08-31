import React from "react";
import { useParams } from "react-router-dom";
import "../styles/Apparts.scss";
import logements from "../Logements.json";
import Slideshow from "../components/Slideshow";
import Collapse from "../components/Collpase";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

const Appartement = () => {
    const { id } = useParams();
    const logement = logements.find((logement) => logement.id === id);
    const star = Array(5).fill()
    const rating = parseInt(logement.rating);
    console.log(star)

    return (
        <div className="appartement-container">
            <div className="carrousel">
            <Slideshow />
            </div>
            

            <div className="maincontaine">
                <div>
                    <h2>{logement.title}</h2>
                    <p>{logement.location}</p>
                    <div className="tag-container">
                        {logement.tags.map((tag, index) => (
                            <span key={index} className="tag-style">{tag}</span>
                        ))}
                    </div>
                    <div>
                    </div>
                </div>


                <div className="sousmain">
                    <div className="profile">
                        <p>{logement.host.name}</p>
                        <img className="idinfo" src={logement.host.picture} alt="" />
                    </div>
                    <div className="stars">
                        {star.map((_, index) => (
                            <FontAwesomeIcon
                                key={index}
                                icon={faStar}
                                style={{ color: index < rating ? '#ff6060' : '#E3E3E3' }}

                            />
                        ))}
                    </div>
                </div>



            </div>


            <section className="collapcontaine">
                <div className="dropdown">
                    <Collapse
                        title={"Description"}
                        content={logement.description}

                    />
                </div>
                <div className="dropdown">
                    <Collapse
                        title={"Équipement"}

                        content={
                            <ul>
                                {logement.equipments.map((equipment, index) => (
                                    <li key={index}>{equipment}</li>
                                ))}
                            </ul>
                        }
                    />

                </div>
            </section>

        </div>
    );
};

export default Appartement;
