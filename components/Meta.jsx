import React from "react";
import Head from "next/head";
import {useRouter} from "next/router";

export const SITE = "https://mutils.net"
export const DEFAULT_DESCRIPTION = "MUtils is a collection of Minecraft mods and plugins: customizable challenges, a fully customizable timer, Veinminer and tools to manage and show off your worlds."
const LOGO = "/mutils500.png"

export const absolute = (path) => path.startsWith("http") ? path : SITE + path

export default function Meta({title, description = DEFAULT_DESCRIPTION, image, noindex, jsonLd}) {
    const {asPath} = useRouter()
    const path = asPath.split(/[?#]/)[0]
    const url = SITE + (path === "/" ? "" : path)
    const img = absolute(image ?? LOGO)

    return <Head>
        <title>{title}</title>
        <meta name="description" content={description}/>
        {noindex ? <meta name="robots" content="noindex, nofollow"/> : <link rel="canonical" href={url}/>}
        <meta property="og:type" content="website"/>
        <meta property="og:site_name" content="MUtils"/>
        <meta property="og:title" content={title}/>
        <meta property="og:description" content={description}/>
        <meta property="og:url" content={url}/>
        <meta property="og:image" content={img}/>
        <meta property="og:locale" content="en_US"/>
        <meta name="twitter:card" content={image ? "summary_large_image" : "summary"}/>
        {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}}/>}
    </Head>
}
