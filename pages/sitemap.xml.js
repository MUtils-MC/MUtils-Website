import {SITE} from "../components/Meta";

const paths = ["/", "/overview", "/download", "/ch/info", "/ch/list", "/ch/addons", "/timer", "/timer/workshop", "/veinminer",
    "/show-my-world", "/chunk-editor", "/shop", "/help", "/styles", "/legal/tos", "/legal/privacy", "/legal/imprint"]

export async function getServerSideProps({res}) {
    res.setHeader("Content-Type", "application/xml")
    res.setHeader("Cache-Control", "public, max-age=86400")
    res.end(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map(p => `  <url><loc>${SITE}${p === "/" ? "" : p}</loc></url>`).join("\n")}
</urlset>`)
    return {props: {}}
}

export default function Sitemap() {}
