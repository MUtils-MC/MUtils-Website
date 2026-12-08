import React from "react";
import {modrinthUrl} from "./projects";

const ext = {target: "_blank", rel: "noopener noreferrer"}

export default function ProjectIntro({project, title, extra, children}) {
    return <section className="row">
        <div className="plate prose grow">
            <h2 className="mc">{title}</h2>
            {children}
        </div>
        <aside className="plate-success side stack">
            <h2 className="mc" style={{fontSize: 18}}>Get {project.name}</h2>
            <a className="btn" href={modrinthUrl(project)} {...ext} style={{color: "var(--green)"}}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true"><path d="M12 3v12M6 10l6 6 6-6M4 21h16"/></svg>
                Modrinth
            </a>
            <a className="btn" href={project.github} {...ext}>Source on GitHub</a>
            {extra}
            <dl className="facts">
                <dt>Platforms</dt><dd>{project.platforms.join(" · ")}</dd>
            </dl>
        </aside>
    </section>
}
