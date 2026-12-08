/** @type {import("next").NextConfig} */
module.exports = {
    async redirects() {
        return [
            {source: "/dc", destination: "https://dc.mutils.net", permanent: true},
            {source: "/discord", destination: "https://dc.mutils.net", permanent: true},
            {source: "/challenges", destination: "/ch/info", permanent: true},
            {source: "/ch", destination: "/ch/info", permanent: true},
            {source: "/premium", destination: "/shop", permanent: true},
        ]
    },
}
