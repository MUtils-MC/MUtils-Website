import React from "react";
import Link from "next/link";
import Layout from "../components/Layout";
import ProjectIntro from "../components/ProjectIntro";
import Showcase from "../components/Showcase";
import {Args, Command, DocsNav} from "../components/Docs";
import {byId} from "../components/projects";

const project = byId("timer")
const designs = [
    ["design-1.webp", "Basic design with dynamic prefix and suffix"],
    ["design-2.webp", "Galaxy style with smooth gradient transitions"],
    ["design-3.webp", "Rainbow colors with flicker effect"],
]
const formats = [
    ["90", "90 seconds"],
    ["1:30", "1 minute 30 seconds"],
    ["1:30:00", "1 hour 30 minutes"],
    ["1h 30m", "Units d, h, m, s, also without spaces like 5m3s"],
    ["-5m", "Negative, with add it subtracts 5 minutes"],
]

export default function Timer() {
    return <Layout title="Timer" project={project} feature="deepdark">
        <ProjectIntro project={project} title="Your timer, your rules"
                      extra={<Link className="btn" href="/timer/workshop">Design Workshop</Link>}>
            <p>Timer adds a fully customizable timer to your game. Change the direction, set goals that stop or start it
                automatically (player or boss death, empty server, …) and track time down to the millisecond.</p>
            <p>Rules go further: freeze the world while paused, put players in spectator after death, respawn instantly and more.
                Every player can also run a personal timer next to the global one.</p>
        </ProjectIntro>

        <Showcase src="/images/projects/timer/menu.webp" alt="Timer settings menu with live preview" kicker="In game" title="Set it all up in one menu">
            <p>Run <code>/timer</code> and change direction, goals, rules and design in a menu with live preview. No config files needed.</p>
        </Showcase>

        <Showcase reverse kicker="Designs" title="From plain to animated" media={designs.map(([file, caption]) =>
            <figure key={file} className="stack" style={{gap: 8}}>
                <span className="socket" style={{background: "#100C16"}}><img className="pixel" src={"/images/projects/timer/" + file} alt={caption} loading="lazy"/></span>
                <figcaption className="caption">{caption}</figcaption>
            </figure>)}>
            <p>The design editor goes from simple colors to gradients and animations, powered
                by <a href="https://webui.advntr.dev/" target="_blank" rel="noopener noreferrer">MiniMessage</a>. Share designs in the
                public Workshop or grab one from other players.</p>
        </Showcase>

        <section className="stack" id="docs">
            <h2 className="mc label">Documentation</h2>
            <div className="docs">
                <DocsNav items={[["start", "Getting started"], ["commands", "Commands"], ["formats", "Time formats"], ["permissions", "Permissions"]]}/>
                <div className="docs-main">
                    <div id="start" className="plate">
                        <h3 className="mc">Getting started</h3>
                        <ol className="steps">
                            <li>Download the jar from Modrinth.</li>
                            <li>Put it into the <code>plugins</code> folder of your server.</li>
                            <li>Restart the server and run <code>/timer</code>.</li>
                        </ol>
                    </div>

                    <div id="commands" className="plate">
                        <h3 className="mc">Commands</h3>
                        <p className="muted" style={{marginBottom: 12, fontSize: 15}}>Commands tagged <span className="tag personal">PERSONAL</span> also
                            work as <code>/ptimer …</code> for your own timer. While the global timer runs, personal timers are shown on top of it.</p>
                        <div className="entries">
                            <Command title="Open settings" cmd="/timer" scope="both" perm="mutils.command.timer">
                                <p>Opens the menu to change direction, goals, rules, design and more. Personal timers have no rules or goals.</p>
                            </Command>
                            <Command title="Resume or pause" cmd="/timer resume|pause" scope="both" perm="mutils.command.timer">
                                <p>Starts or pauses the timer. Pausing can affect the world, depending on the active rules. <code>start</code> works as alias for resume.</p>
                            </Command>
                            <Command title="Reset" cmd="/timer reset" scope="both" perm="mutils.command.timer">
                                <p>Sets the time back to zero.</p>
                            </Command>
                            <Command open title="Get or change time" cmd="/timer time get|set|add <time>" scope="both" perm="mutils.command.timer">
                                <p>Shows the current time, or sets it / adds to it without opening the menu, e.g. <code>/timer time add -5m</code>.
                                    See <a href="#formats">Time formats</a>.</p>
                            </Command>
                            <Command title="Show or hide" cmd="/timer visible <true|false>" scope="both" perm="mutils.command.timer">
                                <p>Hides the timer display without stopping it.</p>
                            </Command>
                            <Command title="Count direction" cmd="/timer direction <up|down>" scope="both" perm="mutils.command.timer">
                                <p>Counts up like a stopwatch or down like a countdown.</p>
                            </Command>
                            <Command title="Switch design" cmd="/timer design <name>" scope="both" perm="mutils.command.timer">
                                <p>Applies a saved design by name or id. Tab completion lists all designs.</p>
                            </Command>
                            <Command title="Set a rule" cmd="/timer rule <rule> <value>" scope="global" perm="mutils.command.timer">
                                <p>Changes a rule directly, e.g. <code>punishment</code> to <code>OFF</code>, <code>KICK</code> or <code>BAN</code>. Only for the global timer.</p>
                            </Command>
                        </div>
                    </div>

                    <div className="row">
                        <div id="formats" className="plate" style={{flex: "1 1 320px", minWidth: 0}}>
                            <h3 className="mc">Time formats</h3>
                            <Args head={["Input", "Means"]} rows={formats}/>
                        </div>
                        <div id="permissions" className="plate-warn" style={{flex: "1 1 320px", minWidth: 0}}>
                            <h3 className="mc">Permissions</h3>
                            <Args head={["Permission", "Grants"]} rows={[
                                ["mutils.command.timer", "Global timer: menu and all commands"],
                                ["mutils.command.ptimer", "Your own personal timer"],
                                ["mutils.command.ptimer-others", "Open personal timers of other players"],
                            ]}/>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </Layout>
}
