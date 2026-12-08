import {Head, Html, Main, NextScript} from "next/document";

export default function Document() {
    return <Html lang="en">
        <Head>
            <link rel="icon" href="/favicon.ico" sizes="any"/>
            <link rel="apple-touch-icon" href="/mutils500.png"/>
            <link rel="manifest" href="/site.webmanifest"/>
            <meta name="theme-color" content="#4FE08A"/>
        </Head>
        <body>
            <Main/>
            <NextScript/>
        </body>
    </Html>
}
