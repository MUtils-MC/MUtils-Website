import "../styles/common.css";
import "../styles/page-main.css";
import "../styles/navbar.css";
import "../styles/popup.css";
import "../styles/profile.css";
import React from "react";
import Head from "next/head";

export default function App({Component, pageProps}) {
    return <>
        <Head>
            <meta name="viewport" content="width=device-width, initial-scale=1"/>
        </Head>
        <Component {...pageProps}/>
    </>
}
