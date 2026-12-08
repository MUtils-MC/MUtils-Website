import React from "react";
import Link from "next/link";
import Icon from "./Icon";

export default function ProjectCard({project: p}) {
    return <Link href={p.href} className="card plate">
        <span className="socket"><img className={"shot" + (p.pixel ? " pixel" : "")} src={p.shot} alt=""/></span>
        <div className="card-head">
            <Icon project={p}/>
            <div>
                <h3 className="mc">{p.name}</h3>
                <p>{p.line}</p>
            </div>
        </div>
        <div className="card-foot">
            <span>{p.platforms.join(" · ")}</span>
            <span className="go mc">Open <span className="arrow"/></span>
        </div>
    </Link>
}
