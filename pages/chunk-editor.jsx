import React from "react";
import Layout from "../components/Layout";
import ProjectIntro from "../components/ProjectIntro";
import Showcase from "../components/Showcase";
import {Args, DocsNav} from "../components/Docs";
import {byId} from "../components/projects";

const project = byId("chunk-editor")

export default function ChunkEditor() {
    return <Layout title="Chunk Editor" project={project} feature="deepdark">
        <ProjectIntro project={project} title="MCA-Selector, right in game">
            <p>Adds a <b>Chunk Editor</b> button to the world edit screen (<code>World Menu → Edit → Chunk Editor</code>).
                View the whole map, select chunks by hand or by criteria (playtime, staleness, distance from spawn) and delete
                them so the game regenerates them on the next visit.</p>
        </ProjectIntro>

        <Showcase src="/images/projects/chunk-editor/edit.webp" alt="Chunk map of a large world with selected chunks" kicker="Edit world" title="Your whole map at once">
            <ul>
                <li>Terrain rendered straight off the region files, respecting biome tint and data driven blocks</li>
                <li>3 levels of detail and a max-height slider (e.g. under the Nether roof)</li>
                <li>Every dimension of the save, including custom dimensions</li>
            </ul>
        </Showcase>

        <Showcase reverse src="/images/projects/chunk-editor/loading.webp" alt="Zooming through a large world map" kicker="Fast" title="Big worlds in seconds">
            <p>Even big and complex worlds load in seconds, 61k chunks in 2.06s on a Ryzen 9 9900X.</p>
        </Showcase>

        <Showcase src="/images/projects/chunk-editor/select.webp" alt="Selecting chunks by rules" kicker="Smart select" title="Select by rules">
            <p>Overlays and heatmaps show inhabited time, entity counts or custom NBT paths. Select by those rules and delete
                <code> region/</code>, <code>entities/</code> and <code>poi/</code> together, after a backup.</p>
        </Showcase>

        <section className="stack" id="docs">
            <h2 className="mc label">Guide</h2>
            <div className="docs">
                <DocsNav items={[["export", "Exporting"], ["import", "Importing"]]}/>
                <div className="docs-main">
                    <div id="export" className="plate prose">
                        <h3 className="mc">Exporting</h3>
                        <p>A selection or world clip can be exported with all region, POI &amp; entity data in vanilla format,
                            cross-compatible with the standalone MCA-Selector.</p>
                        <Args head={["Storage", "Path"]} rows={[
                            ["World clips", "<instance>/chunkclips/"],
                            ["Selections", "<instance>/chunkclips/_selections/"],
                        ]}/>
                    </div>
                    <div id="import" className="plate prose">
                        <h3 className="mc">Importing</h3>
                        <p>Exports can be imported into any world and dimension. Every version lower than the target works, chunks are
                            upgraded automatically. One section is 16 blocks.</p>
                        <Args head={["Option", "Effect"]} rows={[
                            ["Sections", "Range of imported sections (blank = all, -4:0 = only deepslate layer)"],
                            ["Y-Offset", "Shift the import up or down in sections (0 = keep)"],
                            ["Existing chunks", "Keep, Replace or Merge with the existing chunks"],
                        ]}/>
                    </div>
                </div>
            </div>
        </section>
    </Layout>
}
