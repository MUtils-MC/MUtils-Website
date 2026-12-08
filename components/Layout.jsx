import React, {useEffect, useRef} from "react";
import {useRouter} from "next/router";
import Meta, {absolute} from "./Meta";
import {modrinthUrl} from "./projects";
import Navbar from "./Navbar";
import Hero from "./Hero";
import Footer from "./Footer";

const BLOCK = 64

function Feature({type}) {
    if (type === "geode") return <div className="feature geode" aria-hidden="true"><img src="/images/strata/geode.png" alt=""/></div>
    return <div className={"feature " + type} aria-hidden="true"/>
}

function softwareLd(p) {
    return {
        "@context": "https://schema.org", "@type": "SoftwareApplication",
        name: p.name, description: p.description, url: absolute(p.href), image: absolute(p.shot),
        applicationCategory: "GameApplication", operatingSystem: p.platforms.join(", "),
        offers: {"@type": "Offer", price: "0", priceCurrency: "EUR"},
        sameAs: [modrinthUrl(p), p.github],
    }
}

// feature: "mineshaft" | "geode" | "deepdark" - large set piece above the bedrock
export default function Layout({title, description, image, noindex, project, hero, feature, children}) {
    const ref = useRef(null)
    const {pathname} = useRouter()
    const projectPage = project && project.href === pathname

    useEffect(() => {
        const main = ref.current
        const fit = () => {
            const h = main.firstElementChild.getBoundingClientRect().bottom - main.getBoundingClientRect().top + parseFloat(getComputedStyle(main).paddingBottom)
            main.style.minHeight = Math.ceil(h / BLOCK) * BLOCK + "px"
        }
        const observer = new ResizeObserver(fit)
        observer.observe(main.firstElementChild)
        return () => observer.disconnect()
    }, [])

    return <>
        <Meta title={"MUtils · " + title} description={description ?? project?.description} image={image ?? project?.shot}
              noindex={noindex} jsonLd={projectPage && softwareLd(project)}/>
        <Navbar/>
        <Hero title={title} project={project}>{hero}</Hero>
        <main className="strata" ref={ref}>
            <div className="wrap">{children}</div>
        </main>
        {feature && <Feature type={feature}/>}
        <Footer/>
    </>
}
