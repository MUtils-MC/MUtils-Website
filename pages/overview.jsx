import React from "react";
import Link from "next/link";
import Layout from "../components/Layout";
import ProjectCard from "../components/ProjectCard";
import projects from "../components/projects";

const groups = [["gameplay", "Gameplay"], ["world", "World tools"]]

export default function Overview() {
    return <Layout title="Overview" description="All MUtils Minecraft mods and plugins at a glance: Challenges, Timer, Veinminer, Show My World and Chunk Editor for Paper, Fabric and NeoForge." feature="mineshaft">
        <section className="plate row" style={{alignItems: "center", gap: 28}}>
            <img src="/images/icons/mutils500.png" alt="" style={{width: 88, height: 88}}/>
            <div className="prose grow" style={{flexBasis: 420}}>
                <h2 className="mc">One toolbox, many modules</h2>
                <p>MUtils provides a variety of mods &amp; plugins to improve your Minecraft experience. From gameplay changing
                    challenges to tools that help you manage and show off your worlds, every module works on its own.</p>
            </div>
        </section>

        {groups.map(([id, name]) => <section key={id} className="stack">
            <h2 className="mc label">{name}</h2>
            <div className="grid">{projects.filter(p => p.group === id).map(p => <ProjectCard key={p.id} project={p}/>)}</div>
        </section>)}

        <section className="plate row" style={{alignItems: "center", justifyContent: "space-between"}}>
            <div className="prose" style={{flex: "1 1 380px"}}>
                <h2 className="mc" style={{fontSize: 20}}>Need help installing a module?</h2>
                <p>Every project page has setup steps, commands and permissions. Still stuck? Ask on Discord.</p>
            </div>
            <div className="chips" style={{gap: 12}}>
                <Link href="/help" className="btn">Q&amp;A</Link>
                <a href="https://dc.mutils.net" className="btn" target="_blank" rel="noopener noreferrer">Discord</a>
            </div>
        </section>
    </Layout>
}
