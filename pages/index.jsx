import React from "react";
import Link from "next/link";
import Meta, {DEFAULT_DESCRIPTION, SITE} from "../components/Meta";
import useLogin from "../components/auth/useLogin";

const siteLd = [
    {"@context": "https://schema.org", "@type": "WebSite", name: "MUtils", url: SITE},
    {"@context": "https://schema.org", "@type": "Organization", name: "MUtils", url: SITE, logo: SITE + "/mutils500.png",
        sameAs: ["https://github.com/MUtils-MC", "https://dc.mutils.net"]},
]

export default function Index() {
    const loggedIn = useLogin()

    return <>
        <Meta title="MUtils · Minecraft mods & plugins" description={DEFAULT_DESCRIPTION} jsonLd={siteLd}/>
        <div className="landing landscape">
            <header className="landing-top">
                <span className="mc">Minecraft mods &amp; plugins</span>
                {loggedIn
                    ? <Link href="/profile" className="btn">Dashboard</Link>
                    : <Link href="/oauth/login" className="btn">Log in</Link>}
            </header>
            <main className="landing-main">
                <img src="/images/icons/mutils500.png" alt="MUtils logo"/>
                <h1 className="mc landing-title">MUTILS</h1>
                <p className="plate">Unique content for your server and client</p>
                <nav className="landing-nav" aria-label="Main">
                    <Link href="/download" className="btn primary">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true"><path d="M12 3v12M6 10l6 6 6-6M4 21h16"/></svg>
                        Downloads
                    </Link>
                    <Link href="/overview" className="btn">Overview</Link>
                    <Link href="/shop" className="btn gold">Premium</Link>
                    <a href="https://dc.mutils.net" className="btn" target="_blank" rel="noopener noreferrer">Discord</a>
                </nav>
            </main>
            <footer className="landing-foot">
                <span>© {new Date().getFullYear()} MUtils</span>
                <Link href="/legal/privacy">Privacy</Link>
                <Link href="/legal/imprint">Imprint</Link>
                <Link href="/legal/tos">Terms of Service</Link>
            </footer>
        </div>
    </>
}
