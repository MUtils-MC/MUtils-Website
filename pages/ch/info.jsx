import React, {useEffect, useState} from "react";
import Link from "next/link";
import Layout from "../../components/Layout";
import ProjectIntro from "../../components/ProjectIntro";
import Showcase from "../../components/Showcase";
import {Args, Command, DocsNav} from "../../components/Docs";
import {byId} from "../../components/projects";

const project = byId("challenge")
const dataUrl = "https://raw.githubusercontent.com/MUtils-MC/MUtils-Website/master/custom-data/content-links.json"

export default function ChallengeInfo() {
    const [trailer, setTrailer] = useState("https://www.youtube.com/embed/dQpM0Lkeh5c")

    useEffect(() => {
        fetch(dataUrl).then(r => r.json()).then(d => d.mchallengePreviewYT && setTrailer(d.mchallengePreviewYT)).catch(() => {})
    }, [])

    return <Layout title="Challenges" project={project} feature="geode">
        <ProjectIntro project={project} title="Hours of fun for every skill level" extra={<>
            <Link className="btn" href="/ch/list">All challenges</Link>
        </>}>
            <p>From fun and easy modifications, over stunning world changes to hard challenges, you can find everything.
                Each challenge is a separate game modification with plenty of options, and all common challenges are free to use.</p>
        </ProjectIntro>

        <Showcase src="/images/projects/challenge/mlg.webp" alt="MLG challenge in game" kicker="In game" title="Classics like MLG">
            <p>Survive random MLGs, mirror worlds, item decay and dozens more. Browse <Link href="/ch/list">all challenges</Link> with
                their tags to find the right one.</p>
        </Showcase>

        <Showcase reverse src="/images/projects/challenge/chunk-decay.webp" alt="Chunk decay challenge" kicker="World changes" title="Watch the world fall apart">
            <p>World challenges like Chunk Decay, Chunk Flattener or Chunk Breaker change the map itself while you play.</p>
        </Showcase>

        <Showcase kicker="Trailer" title="Latest update" media={<div className="socket video">
            <iframe src={trailer + "?rel=0"} title="MChallenge trailer" loading="lazy"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/>
        </div>}>
            <p>See what is new in the latest MChallenge update.</p>
        </Showcase>

        <section className="stack" id="docs">
            <h2 className="mc label">Documentation</h2>
            <div className="docs">
                <DocsNav items={[["commands", "Commands"], ["rules", "Game rules"]]}/>
                <div className="docs-main">
                    <div id="commands" className="plate">
                        <h3 className="mc">Commands</h3>
                        <div className="entries">
                            <Command open title="Challenge (main command)" cmd="/challenge [<action>|settings]" perm="mutils.challenge">
                                <p>Manage, toggle and set up challenges. Without arguments it opens the setup menu.</p>
                                <Args rows={[
                                    ["start", "Start all selected modifications"],
                                    ["stop", "Stop all active modifications (removes temp data)"],
                                    ["pause", "Pause all active modifications (keeps temp data)"],
                                    ["resume", "Resume all paused modifications"],
                                    ["login", "Connect your account to activate premium features (requires key)"],
                                    ["settings language", "Change the display language"],
                                    ["settings debug", "Toggle debug mode for support"],
                                ]}/>
                                <p><a href="https://translate.mutils.net" target="_blank" rel="noopener noreferrer">Help us translate MUtils</a></p>
                            </Command>
                            <Command title="Position" cmd="/position <set|remove|get|reset> [<name>]" perm="global">
                                <p>Mark positions in your worlds to save them for later. <code>reset</code> removes all entries and
                                    needs <code>mutils.position.reset</code>.</p>
                            </Command>
                            <Command title="Backpack" cmd="/backpack [<player>|setup]" perm="global">
                                <p>Save and share items in a global or personal backpack with changeable size.</p>
                                <Args rows={[
                                    ["<player>", "Open the personal backpack of another player (command.backpack.other)"],
                                    ["setup global", "Switch between global and personal mode"],
                                    ["setup size", "Change the size of all backpacks (items are kept)"],
                                    ["setup reset", "Clear all backpacks (mutils.backpack.setup)"],
                                ]}/>
                            </Command>
                            <Command title="Invsee" cmd="/invsee <player>" perm="mutils.invsee">
                                <p>Look into the live inventory of other players and modify it.</p>
                            </Command>
                            <Command title="Hide & show" cmd="/hide [<players>] · /show [<players>]" perm="mutils.hide">
                                <p>Hide yourself or others from other players, even outside spectator mode. Without target it applies to you.</p>
                            </Command>
                            <Command title="Heal" cmd="/heal [<players>]" perm="mutils.heal">
                                <p>Heal and feed yourself or other players.</p>
                            </Command>
                            <Command title="Reset" cmd="/reset" perm="mutils.reset">
                                <p>Deletes all loaded worlds and recreates the three base dimensions randomly. The server restarts once.</p>
                            </Command>
                        </div>
                    </div>

                    <div id="rules" className="plate prose">
                        <h3 className="mc">Custom game rules</h3>
                        <p>Toggle them with <code>/rule &lt;rule&gt; &lt;value&gt;</code>.</p>
                        <Args head={["Rule", "Effect"]} rows={[
                            ["Hearts in tab", "Show the health of all players in the tab list"],
                            ["Toggle PvP", "Quickly toggle damage between players"],
                            ["Fancy Chat", "Modern join, quit and chat messages"],
                        ]}/>
                    </div>
                </div>
            </div>
        </section>
    </Layout>
}
