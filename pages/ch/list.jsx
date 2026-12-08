import React, {useEffect, useState} from "react";
import {load} from "js-yaml";
import Layout from "../../components/Layout";
import ChallengeBox from "../../components/ChallengeBox";
import {byId} from "../../components/projects";

const dataUrl = "https://raw.githubusercontent.com/MUtils-MC/MChallenge/master/data/challenges.json"
const langUrl = "https://raw.githubusercontent.com/MUtils-MC/MChallenge/master/data/language/mchallenge/en.yml"

function image(entry) {
    if (entry.item != null) return [entry.item, "ITEM"]
    if (entry.block != null) return [entry.block, "BLOCK"]
    return ["https://mc-heads.net/head/" + entry.head, "URL"]
}

export async function getStaticProps() {
    try {
        const [challenges, text] = await Promise.all([fetch(dataUrl).then(r => r.json()), fetch(langUrl).then(r => r.text())])
        const {items, tags} = load(text) ?? {}
        return {props: {challenges, lang: {items: {ch: items?.ch ?? {}, chS: items?.chS ?? {}}, tags: tags ?? {}}}, revalidate: 3600}
    } catch {
        return {props: {challenges: null, lang: null}, revalidate: 60}
    }
}

export default function ChallengeList({challenges, lang}) {
    const [filter, setFilter] = useState("")
    const failed = !challenges || !lang

    useEffect(() => {
        setFilter(new URL(window.location.href).searchParams.get("search") ?? "")
    }, [])

    function updateFilter(value) {
        setFilter(value)
        const url = new URL(window.location.href)
        if (value) url.searchParams.set("search", value); else url.searchParams.delete("search")
        history.replaceState({}, "", url)
    }

    const query = filter.toUpperCase()
    const entries = (failed ? [] : challenges).map(entry => {
        const text = lang.items?.ch?.[entry.key] ?? {n: entry.key, l: entry.key}
        return {...entry, name: text.n, desc: text.l.replaceAll("<br>", " ")}
    }).filter(e => !query || e.name.toUpperCase().includes(query) || e.desc.toUpperCase().includes(query) || e.tags?.includes(query))

    return <Layout title="All Challenges" description="Browse and search all MChallenge challenges for Minecraft with tags, settings and descriptions. All common challenges are free to use." project={byId("challenge")} feature="geode">
        <section className="plate prose">
            <h2 className="mc">The largest collection of Minecraft challenges</h2>
            <p>Each challenge is a separate game modification with plenty of customization options. Some need MUtils Premium,
                but all common challenges from popular plugins are <b>free to use</b>. Tags help you find the right one.</p>
        </section>

        <section className="stack">
            <label className="plate stack" style={{gap: 8}}>
                <span className="mc" style={{fontSize: 20}}>Search</span>
                <input className="input" type="search" placeholder="Name, description or tag (e.g. FREE)" maxLength={40}
                       value={filter} onChange={e => updateFilter(e.target.value)}/>
            </label>
            {failed && <p className="plate-critical">The challenge list could not be loaded. Please try again later or contact the support.</p>}
            <div className="grid">
                {entries.map(e => {
                    const [img, type] = image(e)
                    return <ChallengeBox key={e.key} entry={e} img={img} imgType={type} lang={lang}/>
                })}
            </div>
        </section>
    </Layout>
}
