import "../styles/Logements.scss"
import logements from "../Logements.json"



function Logements() {
   // const {id,cover,title} = logement
    console.log(logements);
    return (

        <div className="logements">

            <div className="logements-grid">

                {
                    logements.map((logement, index) => (
                        <article key={index} className="logement-card">
                            <a href={`/appartement/${logement.id}`}>
                            <img src={logement.cover} alt={logement.title} />
                            <p key={index}>{logement.title}</p>
                            </a>
                        </article>

                    ))
                }




            </div>
        </div>


    );
}

export default Logements;