import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import "../styles/collaps.scss"



function Collapse({ title, content }) {
    const [open, setopen] = useState(false)
    

    return (
        <>
            <div className="dropanddown" onClick={() => setopen(!open)}>
                {title}
                {<FontAwesomeIcon style={{transform: open ? 'rotate(0deg)' : 'rotate(180deg)' , transition : '0.5s' }}
                icon={faChevronDown}  />}
            </div>
            {open && (
                <div className="dropcontent">                   
                  {content}
                </div>
            )}
        </>
    )
}
export default Collapse;