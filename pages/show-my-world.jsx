import React from "react";
import Layout from "../components/Layout";
import ProjectIntro from "../components/ProjectIntro";
import Showcase from "../components/Showcase";
import {Args} from "../components/Docs";
import {byId} from "../components/projects";

const project = byId("show-my-world")

export default function ShowMyWorld() {
    return <Layout title="Show My World" project={project} feature="geode">
        <ProjectIntro project={project} title="Your worlds as the title panorama">
            <p>Selecting a world or server displays your world in the panorama, directly where you left the last time.
                Tired of the vanilla panorama? Set your last played world or a random one as default.</p>
            <p>Supports shaders, mods &amp; resource packs out of the box. Client side only.</p>
        </ProjectIntro>

        <Showcase src="/images/projects/show-my-world/preview.webp" alt="World list showing the selected world as panorama" kicker="World list" title="See it before you join">
            <p>Every world and server in the list shows its own panorama, captured automatically when you leave.</p>
        </Showcase>

        <Showcase reverse src="/images/projects/show-my-world/animation.webp" alt="Panorama cross-fading between worlds" kicker="Animation" title="Smooth switching">
            <p>Panoramas cross-fade when you switch the selection. Set the fade length or switch instantly.</p>
        </Showcase>

        <section className="stack" id="docs">
            <h2 className="mc label">Settings</h2>
            <div className="plate prose">
                <Args head={["Setting", "What it does"]} rows={[
                    ["Auto Capture", "Capture on world leave"],
                    ["Default Panorama", "What shows with nothing selected: Vanilla, Last Played or Random"],
                    ["Fade (ms)", "Cross-fade length, 0 switches instantly"],
                    ["Toggle", "Toggle off the override for testing"],
                ]}/>
                <p>The config lives in <code>config/showmyworld/settings.json</code> or via ModMenu. Panoramas are saved
                    in <code>&lt;world&gt;/panorama/screenshots/</code> in vanilla format. Place your own panorama
                    in <code>&lt;world&gt;/panorama/</code> to override auto mode.</p>
            </div>
        </section>
    </Layout>
}
