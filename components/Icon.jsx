import React from "react";

// Icons without a solid square shape (bare) get no socket frame
export default function Icon({project: p, hero}) {
    if (hero) return <img className={p.bare ? "icon-bare" : "framed"} src={p.icon} alt=""/>
    if (p.bare) return <img className="icon-bare" src={p.icon} alt=""/>
    return <span className="socket"><img src={p.icon} alt=""/></span>
}
