import "../styles/common.css";
import "../styles/page-main.css";
import "../styles/navbar.css";
import "../styles/popup.css";
import "../styles/profile.css";
import React from "react";
import Head from "next/head";
import {Inter, JetBrains_Mono} from "next/font/google";

const inter = Inter({subsets: ["latin"]})
const mono = JetBrains_Mono({subsets: ["latin"], weight: "500"})

export default function App({Component, pageProps}) {
    return <>
        <Head>
            <meta name="viewport" content="width=device-width, initial-scale=1"/>
        </Head>
        <style jsx global>{`
            :root {
                --font-inter: ${inter.style.fontFamily};
                --font-mono: ${mono.style.fontFamily};
            }
        `}</style>
        <Component {...pageProps}/>
    </>
}
