import React from "react";
import "../styles/Error.scss"

const Error = () => {
    return (
        <div>
            <div className="errorcontain" >
                <h1 >404</h1>
                <h2>Oups! La page que vous demandez n'existe pas.</h2>
                <a href="/">Retourner sur a page d'accueil</a>
            </div>

        </div>


    );
};

export default Error; 