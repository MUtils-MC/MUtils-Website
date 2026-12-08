import React from "react";
import Link from "next/link";
import Layout from "../components/Layout";
import Icon from "../components/Icon";
import projects, {modrinthUrl} from "../components/projects";

const ext = {target: "_blank", rel: "noopener noreferrer"}

export default function Download() {
    return <Layout title="Download" description="Download MUtils Minecraft mods and plugins from Modrinth: Challenges, Timer, Veinminer, Show My World and Chunk Editor. Install only what you need." feature="geode">
        <section className="plate prose">
            <h2 className="mc">Pick your modules</h2>
            <p>MUtils is split into separate modules, so you only install what you need. By downloading our modifications you agree
                to <a href="https://www.minecraft.net/eula" {...ext}>Minecraft&apos;s EULA</a> and
                our <Link href="/legal/tos">Terms of Service</Link>.</p>
        </section>

        <section className="stack">
            {projects.map(p => <div key={p.id} className="plate download-row">
                <Link href={p.href} className="download-link">
                    <Icon project={p}/>
                    <div className="info">
                        <h2 className="mc">{p.name}</h2>
                        <p className="muted" style={{fontSize: 17}}>{p.line}</p>
                        <p className="muted" style={{fontSize: 15}}>{p.platforms.join(" · ")}</p>
                    </div>
                </Link>
                <div className="actions">
                    <a className="btn primary" href={modrinthUrl(p)} {...ext}>Modrinth</a>
                    <a className="btn" href={p.github} {...ext}>GitHub</a>
                    <Link className="btn" href={p.href}>Details</Link>
                </div>
            </div>)}
        </section>
    </Layout>
}
