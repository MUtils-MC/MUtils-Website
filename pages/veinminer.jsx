import React from "react";
import Layout from "../components/Layout";
import ProjectIntro from "../components/ProjectIntro";
import Showcase from "../components/Showcase";
import {Args, Command, DocsNav} from "../components/Docs";
import {byId} from "../components/projects";

const project = byId("veinminer")
const ext = {target: "_blank", rel: "noopener noreferrer"}
const settings = [
    ["mustSneak", "on: must sneak, inverted: must not sneak, off: ignored", "off"],
    ["cooldown", "Time between players are able to veinmine (ticks)", "20"],
    ["delay", "Time between each automated block break (ticks)", "1"],
    ["maxChain", "Max amount of blocks that break from one source block", "100"],
    ["needCorrectTool", "If blocks have a required tool, it must be used", "true"],
    ["searchRadius", "Blocks around connected blocks to search (max 5)", "1"],
    ["permissionRestricted", "Only players with veinminer.use can veinmine", "false"],
    ["mergeItemDrops", "All item drops are merged to the source block", "false"],
    ["durabilityDecrease", "Each mined block reduces durability", "true"],
    ["hungerPerBlock", "Saturation drain per veinmined block (vanilla 0.005)", "0.0"],
    ["separateGroupMining", "Groups only veinmine the exact mined block", "false"],
]

export default function Veinminer() {
    return <Layout title="Veinminer" project={project} feature="mineshaft">
        <ProjectIntro project={project} title="Mine one, get the whole vein">
            <p>Mine a single block to mine the whole vein. Highly configurable and works everywhere, even on your vanilla server.
                Veinminer runs server side, so every client is supported.</p>
            <p>Comes in two versions: <b>2.x</b> as fully customizable mod &amp; plugin (Fabric/Quilt, Paper/Purpur/Folia, NeoForge)
                and <b>1.x</b> as light datapack with vanilla &amp; snapshot support.</p>
        </ProjectIntro>

        <Showcase src="https://github.com/user-attachments/assets/fc2ea751-dcff-47a8-8712-a1becbcc3c7b" alt="Mining one ore breaks the whole vein" kicker="In game" title="Satisfying instead of tedious">
            <p>Mining one block mines all connected ones of the same type. Add the <a href="https://modrinth.com/project/veinminer-client" {...ext}>Hotkey
                Addon</a> to only veinmine while holding a key and get a mining preview.</p>
        </Showcase>

        <Showcase reverse src="/images/projects/veinminer/groups.webp" alt="Block groups mined together" kicker="Block groups" title="Your own rules per group">
            <p>Groups hold multiple blocks that are treated like the same block, optionally limited to certain tools, e.g. logs only with axes.
                Use the <a href="https://modrinth.com/project/veinminer-enchantment" {...ext}>Enchantment Addon</a> to limit veinmining to enchanted tools.</p>
        </Showcase>

        <section className="stack" id="docs">
            <h2 className="mc label">Documentation</h2>
            <div className="docs">
                <DocsNav items={[["commands", "Commands (2.x)"], ["settings", "Settings"], ["groups", "Block groups"], ["datapack", "Datapack (1.x)"]]}/>
                <div className="docs-main">
                    <div id="commands" className="plate">
                        <h3 className="mc">Commands (2.x)</h3>
                        <div className="entries">
                            <Command title="Edit block list" cmd="/veinminer blocks" perm="veinminer.blocks">
                                <p>Edit blocks that are veinmineable with every tool. Block and item inputs accept tags like <code>#minecraft:logs</code>.</p>
                            </Command>
                            <Command title="Edit groups" cmd="/veinminer groups" perm="veinminer.groups">
                                <p>Create and edit block groups with precise tool rules. See <a href="#groups">Block groups</a>.</p>
                            </Command>
                            <Command title="Toggle Veinminer" cmd="/veinminer toggle" perm="veinminer.toggle">
                                <p>Turns Veinminer on or off server wide. Settings are kept.</p>
                            </Command>
                            <Command open title="Change settings" cmd="/veinminer settings <setting> [<value>]" perm="veinminer.settings">
                                <p>Changes a setting like cooldown or max chain. Leave out the value to see the current state.</p>
                            </Command>
                            <Command title="Presets" cmd="/veinminer presets" perm="veinminer.groups">
                                <p>Quickly set up some useful groups &amp; settings.</p>
                            </Command>
                        </div>
                        <p className="muted" style={{marginTop: 12, fontSize: 14}}>OP players have all permissions. To grant them manually,
                            use <a href="https://luckperms.net/" {...ext}>LuckPerms</a> (NeoForge not supported yet).</p>
                    </div>

                    <div id="settings" className="plate">
                        <h3 className="mc">Settings</h3>
                        <Args head={["Setting", "Description", "Default"]} rows={settings}/>
                    </div>

                    <div id="groups" className="plate prose">
                        <h3 className="mc">Block groups</h3>
                        <p>All blocks inside one group are mined together, unless <code>separateGroupMining</code> is on. A block can be in
                            multiple groups. Groups without tools allow every tool.</p>
                        <Args head={["Command", "Does"]} rows={[
                            ["/veinminer groups create <name> [<blocks>]", "Create a group"],
                            ["/veinminer groups edit <name> add-block <block>", "Add a block or tag"],
                            ["/veinminer groups edit <name> remove-block <block>", "Remove a block"],
                            ["/veinminer groups edit <name> add-tool <item>", "Limit the group to a tool"],
                            ["/veinminer groups edit <name> remove-tool <item>", "Remove a tool limit"],
                        ]}/>
                        <p>Groups are stored in <code>veinminer/default_groups.json</code> inside <code>config/</code> (mods) or <code>plugins/</code> (plugins).</p>
                    </div>

                    <div id="datapack" className="plate-warn prose">
                        <h3 className="mc">Datapack (1.x)</h3>
                        <p>The datapack works on every server and world. Run <code>/function veinminer:_config</code> (OP/cheats) to open
                            an interactive settings menu in chat.</p>
                    </div>
                </div>
            </div>
        </section>
    </Layout>
}
