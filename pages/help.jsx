import React from "react";
import Layout from "../components/Layout";
import {Command} from "../components/Docs";

const ext = {target: "_blank", rel: "noopener noreferrer"}
const faq = [
    ["Installation", [
        ["How do I install a Paper plugin?", <p key="p">You need a server. Download the jar from <a href="https://papermc.io" {...ext}>papermc.io</a>, put it in a folder and
            create a <code>plugins</code> folder next to it with all plugins inside. Then create a start script
            with <code>java -Xms1G -Xmx4G -jar server.jar</code> (replace server.jar with your Paper jar name) and run it.</p>],
        ["How do I install a Fabric mod?", <p key="f">Fabric mods work on the client and on servers. On the client, open your Minecraft folder
            (e.g. via Resource Packs → Open Pack Folder, then one folder up) and put the mods into the <code>mods</code> folder.</p>],
    ]],
    ["Premium", [
        ["How do I enable Premium in MChallenge?", <p key="c">Join your server and enter <code>/ch login &lt;key&gt;</code>. Your key is in
            your account dashboard. You need OP on your server (<code>/op &lt;name&gt;</code>).</p>],
        ["How do I enable Premium in MTimer?", <p key="t">Join your server and enter <code>/timer login &lt;key&gt;</code>. Your key is in
            your account dashboard. You need OP on your server.</p>],
    ]],
    ["Contributing", [
        ["Can I contribute?", <p key="g">All MUtils modules are open source. Contribute features or fixes on <a href="https://github.com/MUtils-MC" {...ext}>GitHub</a> as
            long as they follow the code style.</p>],
        ["How can I support the project?", <p key="s">Buy MUtils Premium to unlock all premium features or leave a small donation.
            Click Premium at the top.</p>],
    ]],
]

export default function Help() {
    return <Layout title="Q&A" description="MUtils Q&A: how to install Paper plugins and Fabric mods, enable Premium in MChallenge and MTimer, contribute and support the project." feature="mineshaft">
        <section className="plate prose">
            <h2 className="mc">Common questions</h2>
            <p>If you need further help, ask on our <a href="https://dc.mutils.net" {...ext}>Discord server</a>.</p>
        </section>
        {faq.map(([group, items]) => <section key={group} className="stack">
            <h2 className="mc label">{group}</h2>
            <div className="entries">{items.map(([q, a], i) => <Command key={q} title={q} open={i === 0}>{a}</Command>)}</div>
        </section>)}
    </Layout>
}
