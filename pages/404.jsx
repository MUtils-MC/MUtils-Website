import React from "react";
import Link from "next/link";
import Layout from "../components/Layout";

export default function NotFound() {
    return <Layout title="404" noindex>
        <section className="plate-critical row" style={{alignItems: "center"}}>
            <img src="/images/peepers.webp" alt="" style={{width: 120}}/>
            <div className="prose grow" style={{flexBasis: 360}}>
                <h2 className="mc">Nothing mined here</h2>
                <p>This page does not exist (anymore). Go back or pick another page.</p>
            </div>
            <Link className="btn" href="/overview">Overview</Link>
        </section>
    </Layout>
}
