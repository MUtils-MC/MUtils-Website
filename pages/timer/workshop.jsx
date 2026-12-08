import React from "react";
import Link from "next/link";
import Layout from "../../components/Layout";
import {byId} from "../../components/projects";

export default function Workshop() {
    return <Layout title="Workshop" description="The MTimer design workshop to upload and download custom timer designs. Currently in testing and not released yet." project={byId("timer")} feature="deepdark">
        <section className="plate-warn row" style={{alignItems: "center"}}>
            <div className="prose grow">
                <h2 className="mc">Coming soon</h2>
                <p>The MTimer workshop is in testing and not released yet. We do our best to get it ready soon.</p>
            </div>
            <Link className="btn" href="/timer">Back to Timer</Link>
        </section>
    </Layout>
}
