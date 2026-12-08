import React, {useEffect, useState} from "react";
import Layout from "../components/Layout";
import DisplayBox from "../components/DisplayBox";
import LoginDataCache from "../components/auth/LoginDataCache";
import {stylePreview} from "../components/profile/StyleList";

export default function Styles() {
    const [styles, setStyles] = useState([])

    useEffect(() => {
        fetch("https://api.mutils.net/account/color/getall", {
            headers: {"API-Version": "MUtils-API-1.1", "key": LoginDataCache.key, "id": LoginDataCache.id}
        }).then(r => r.json()).then(setStyles).catch(() => {})
    }, [])

    return <Layout title="Styles" description="Browse all MUtils styles: color schemes that change how your MUtils menus and messages look. Collect more by joining events." feature="geode">
        <section className="plate prose">
            <h2 className="mc">Color schemes for MUtils</h2>
            <p>Styles change the way your MUtils look. Collect more by joining events on
                our <a href="https://dc.mutils.net" target="_blank" rel="noopener noreferrer">Discord</a>, purchasing a license or donating.</p>
        </section>
        <div className="grid">{styles.map(s => <DisplayBox key={s.type ?? s.name} name={s.name} desc={s.desc} preview={stylePreview(s)}/>)}</div>
    </Layout>
}
