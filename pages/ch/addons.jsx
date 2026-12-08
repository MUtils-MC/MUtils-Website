import React from "react";
import Layout from "../../components/Layout";
import AddonBox from "../../components/AddonBox";
import {byId} from "../../components/projects";

const addonsUrl = "https://raw.githubusercontent.com/MUtils-MC/MUtils-Website/master/custom-data/mchallenge-addons.json"
const ext = {target: "_blank", rel: "noopener noreferrer"}

export async function getStaticProps() {
    try {
        return {props: {addons: await fetch(addonsUrl).then(r => r.json())}, revalidate: 3600}
    } catch {
        return {props: {addons: []}, revalidate: 60}
    }
}

export default function Addons({addons}) {
    return <Layout title="Addons" description="Community made MChallenge addons that add new user made challenges to MUtils. Create your own with the MChallenge API template." project={byId("challenge")} feature="geode">
        <section className="plate prose">
            <h2 className="mc">Community challenges</h2>
            <p>Browse all MChallenge addons to add user made challenges to MUtils. Create your own with
                the <a href="https://github.com/MUtils-MC/MChallenge-Addon" {...ext}>MChallenge API template</a> and open a ticket on
                our <a href="https://dc.mutils.net" {...ext}>Discord server</a> to submit it. Addons come with no warranty.</p>
        </section>
        <div className="grid">
            {addons.map(a => <AddonBox key={a.name} name={a.name || "Unknown name"} desc={a.description || "No description"} tags={a.tags}
                                       authors={a.authors} downloads={a.downloads} version={a.version} img={a.image} loader="Paper" banner={a.banner}/>)}
        </div>
    </Layout>
}
