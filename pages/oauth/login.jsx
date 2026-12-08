import React, {useEffect, useState} from "react";
import Link from "next/link";
import Layout from "../../components/Layout";

const url = "https://api.mutils.net/dc/redirect?app=mutils"

export default function Login() {
    const [ask, setAsk] = useState(false)

    useEffect(() => {
        if (localStorage.getItem("privacy-confirm") === "true") window.location.replace(url)
        else setAsk(true)
    }, [])

    function accept() {
        localStorage.setItem("privacy-confirm", "true")
        window.location.replace(url)
    }

    return <Layout title="Log in" noindex>
        {ask ? <section className="plate prose stack" style={{maxWidth: 640, margin: "0 auto"}}>
            <h2 className="mc">Log in with Discord</h2>
            <p>By logging in you accept our <Link href="/legal/privacy">privacy policy</Link> and
                our <Link href="/legal/tos">terms of service</Link>. If you don&apos;t have a MUtils account yet, we create one for you.</p>
            <button type="button" className="btn primary" onClick={accept}>Accept &amp; log in</button>
        </section> : <p className="plate">Redirecting…</p>}
    </Layout>
}
