import React from "react";

export default function Showcase({src, alt, kicker, title, reverse, pixel, media, children}) {
    return <section className={"showcase" + (reverse ? " reverse" : "")}>
        <div className="media">
            {media ?? <figure className="socket"><img className={pixel ? "pixel" : ""} src={src} alt={alt} loading="lazy"/></figure>}
        </div>
        <div className="plate prose">
            {kicker && <span className="kicker mc">{kicker}</span>}
            <h2 className="mc">{title}</h2>
            {children}
        </div>
    </section>
}
