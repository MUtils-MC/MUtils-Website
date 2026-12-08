import React from "react";
import Link from "next/link";
import Layout from "../components/Layout";
import {Command} from "../components/Docs";

const perks = [
    ["Lifetime license", "A permanent license for your account"],
    ["All Challenges", "Access to all challenges in MChallenge"],
    ["Auto updater", "MUtils scans for updates and installs them on restart"],
    ["Friend Gifting", "Gift MUtils Lite to 3 friends for 7 days (in discord /account gift)"],
    ["Beta content", "Use beta content that may or may not be published"],
    ["Extra support", "Most of the revenue flows directly into our servers"],
]
const tiers = [
    {name: "MUtils Lite", image: "/images/icons/mutils-lite.png", kofi: "f018432bf2", has: 3, servers: 2},
    {name: "MUtils Ultimate", image: "/images/icons/mutils500.png", kofi: "34a67861f1", has: perks.length, servers: 5, best: true},
]

function Tier({tier}) {
    return <div className={(tier.best ? "plate-success" : "plate") + " shop-item"}>
        <h2 className="mc" style={{textAlign: "center", fontSize: 22}}>{tier.name}</h2>
        <img src={tier.image} alt=""/>
        <ul className="perks">
            {perks.map(([name, desc], i) => <li key={name}>
                <span className={"perk-mark " + (i < tier.has ? "yes" : "no")} aria-label={i < tier.has ? "Included" : "Not included"}>{i < tier.has ? "+" : "-"}</span>
                <span>{name}<small>{desc}</small></span>
            </li>)}
            <li><span className="perk-mark count">{tier.servers}x</span><span>{tier.servers} servers<small>Activate Premium on {tier.servers} unique servers</small></span></li>
            <li><span className="perk-mark count">1x</span><span>Singleplayer<small>Use Premium in singleplayer</small></span></li>
        </ul>
        <a className="btn primary" href={"https://ko-fi.com/s/" + tier.kofi} target="_blank" rel="noopener noreferrer">Buy on Ko-fi</a>
    </div>
}

export default function Shop() {
    return <Layout title="Premium" description="Get MUtils Premium as a one time, lifetime purchase for every project: all challenges, the timer design workshop and more. How it works and how to get it free." feature="geode">
        <section className="plate prose">
            <h2 className="mc">Support MUtils</h2>
            <p>MUtils is community based and survives through your support. Despite ongoing server costs we decided against
                subscriptions: every offer is a one time, lifetime purchase. Premium covers server costs of about <b>191€ per year</b> plus <b>13€ per
                year</b> for domains.</p>
        </section>
        <section className="row" style={{justifyContent: "center", gap: 32}}>
            {tiers.map(t => <Tier key={t.name} tier={t}/>)}
        </section>

        <section className="stack">
            <h2 className="mc label">Questions</h2>
            <div className="entries">
                <Command open title="How does Premium work?">
                    <ul>
                        <li>All offers are <b>lifetime</b>, no subscriptions, and unlock <b>every</b> project.</li>
                        <li>When you log in the first time (More → Log in), an account with a unique key is created. This key logs you in
                            in game and only works with your Minecraft account.</li>
                        <li>If your account has a server slot left, the server connects to your account automatically.</li>
                    </ul>
                    <p><Link href="/help">Log in guide</Link></p>
                </Command>
                <Command title="What do I unlock in MChallenge?">
                    <ul>
                        <li>Over 60 challenges with about 2 new ones per month</li>
                        <li>Play new challenges 2 weeks earlier than everyone else</li>
                        <li>Download addons in game without restarting the server</li>
                        <li>Upload your own addons and get highlighted in the <Link href="/ch/addons">addons list</Link></li>
                    </ul>
                </Command>
                <Command title="Can I get Premium for free?">
                    <ul>
                        <li>We regularly run <b>giveaways</b> on our <a href="https://dc.mutils.net" target="_blank" rel="noopener noreferrer">Discord server</a>.</li>
                        <li>All <b>server boosters</b> get Premium. We may remove this offer if it gets overused.</li>
                        <li>Translators receive free Premium, read more <a href="https://github.com/MUtils-MC/Translations" target="_blank" rel="noopener noreferrer">here</a>.</li>
                    </ul>
                </Command>
            </div>
        </section>
    </Layout>
}
