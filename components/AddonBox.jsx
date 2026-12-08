import React, {useState} from "react";
import Popup from "reactjs-popup";

const BARRIER = "/images/mc/grab/barrier.png"
const LINKS = [["modrinth", "Modrinth"], ["cf", "CurseForge"], ["github", "GitHub"]]

export default function AddonBox({name, desc, tags = [], authors = [], version, img, loader, banner, downloads = {}}) {
    const [src, setSrc] = useState(img || BARRIER)
    const versions = version ? [version.from, version.to].filter(Boolean).join(" – ") : "Unknown"

    return <Popup className="addons" modal nested trigger={
        <button type="button" className="plate tile">
            <div className="tile-head">
                <span className="socket"><img src={src} alt="" loading="lazy" onError={() => setSrc(BARRIER)}/></span>
                <h3 className="mc">{name}</h3>
            </div>
            <p>{desc}</p>
            {tags.length > 0 && <div className="chips">{tags.map(t => <span className="tag" key={t}>{t}</span>)}</div>}
        </button>
    }>
        {close => <div className="addon-popup">
            <button type="button" className="btn close" aria-label="Close" onClick={close}>×</button>
            <div className="banner" style={{background: banner || "var(--green-edge)"}}/>
            <div className="head"><span className="socket"><img src={src} alt="" onError={() => setSrc(BARRIER)}/></span></div>
            <h2 className="mc">{name}</h2>
            <p className="muted">{desc}</p>
            <dl>
                <dt>Platform</dt><dd>{loader}</dd>
                <dt>Versions</dt><dd>{versions}</dd>
                <dt>Authors</dt><dd>{authors.join(", ") || "Unknown"}</dd>
                {tags.length > 0 && <><dt>Tags</dt><dd>{tags.join(", ")}</dd></>}
            </dl>
            <div className="chips">
                {LINKS.filter(([k]) => downloads[k]).map(([k, label]) =>
                    <a key={k} className="btn" href={downloads[k]} target="_blank" rel="noopener noreferrer">{label}</a>)}
            </div>
        </div>}
    </Popup>
}
