import React, {useState} from "react";
import Popup from "reactjs-popup";
import DisplayBox, {source} from "./DisplayBox";

const BARRIER = "/images/mc/grab/barrier.png"

function lines(text) {
    return (text ?? "").split("<br>").map(l => l.replace(/<[^>]+>/g, "").trim()).filter(Boolean)
}

function versionName(v) {
    if (v == null) return null
    if (v < 0) return "In development"
    return "v" + String(v).split("").join(".")
}

export default function ChallengeBox({entry, img, imgType, lang}) {
    const [open, setOpen] = useState(false)
    const [src, setSrc] = useState(source(img, imgType))
    const text = lang.items?.ch?.[entry.key] ?? {}
    const settingsLang = lang.items?.chS?.[entry.key] ?? {}
    const tags = entry.tags ?? []
    const settings = entry.settings ?? []
    const version = versionName(entry.version)

    return <>
        <DisplayBox name={entry.name} desc={entry.desc} tags={tags} img={img} imgType={imgType} isNew={entry.new === true} onClick={() => setOpen(true)}/>
        <Popup className="addons" modal nested open={open} onClose={() => setOpen(false)}>
            {close => <div className="addon-popup challenge-popup">
                <button type="button" className="btn close" aria-label="Close" onClick={close}>×</button>
                {entry.preview
                    ? <img className="preview" src={entry.preview} alt={entry.name + " preview"}/>
                    : <div className="banner" style={{background: "var(--green-edge)"}}/>}
                <div className="head">
                    <span className="socket"><img className={imgType === "ITEM" ? "pixel" : ""} src={src} alt="" onError={() => setSrc(BARRIER)}/></span>
                    <h2 className="mc">{entry.name}</h2>
                </div>
                <div className="muted">{lines(text.l).map((l, i) => <p key={i}>{l}</p>)}</div>
                {(entry.new || tags.length > 0) && <div className="chips">
                    {entry.new && <span className="tag new">NEW</span>}
                    {tags.map(t => <span className="tag" key={t}>{t}</span>)}
                </div>}
                <dl>
                    {version && <><dt>Added in</dt><dd>{version}</dd></>}
                    {tags.map(t => lang.tags?.[t]?.l && <React.Fragment key={t}><dt>{t}</dt><dd>{lang.tags[t].l}</dd></React.Fragment>)}
                </dl>
                {settings.length > 0 && <>
                    <h3 className="mc">Settings</h3>
                    <dl>
                        {settings.map(s => <React.Fragment key={s}>
                            <dt>{settingsLang[s]?.n ?? s}</dt>
                            <dd>{lines(settingsLang[s]?.l).join(" ") || "-"}</dd>
                        </React.Fragment>)}
                    </dl>
                </>}
            </div>}
        </Popup>
    </>
}
