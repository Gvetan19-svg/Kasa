import React from "react";
import "../styles/Navigation.scss";

function Navigation() {
    return (
        <nav className="navbar">
        <img src="/_Header.png" alt="Kasa logo"  />
        <ul className="navbar_links">
            <li><a href="/">Accueil</a></li>
            <li><a href="/About">À propos</a></li>
        </ul>
    </nav>

    );
}

export default Navigation;
