import React, {useState} from "react";

const BARRIER = "/images/mc/grab/barrier.png"

export function source(img, type) {
    if (type === "ITEM") return "/images/mc/grab/items/" + img + ".png"
    if (type === "BLOCK") return "/images/mc/grab/rendered/" + img + ".png"
    return img || BARRIER
}

export default function DisplayBox({name, desc, tags, img, imgType, isNew, preview, selected, onClick}) {
    const [src, setSrc] = useState(source(img, imgType))
    const Tag = onClick ? "button" : "div"

    return <Tag className={(isNew ? "plate-success" : "plate") + " tile" + (selected ? " selected" : "")} onClick={onClick} type={onClick ? "button" : undefined}>
        <div className="tile-head">
            {!preview && <span className="socket">
                <img className={imgType === "ITEM" ? "pixel" : ""} src={src} alt="" loading="lazy" onError={() => setSrc(BARRIER)}/>
            </span>}
            <h3 className="mc">{name}</h3>
        </div>
        {preview}
        {desc && <p>{desc}</p>}
        {(isNew || tags?.length > 0) && <div className="chips">
            {isNew && <span className="tag new">NEW</span>}
            {tags?.map(t => <span className="tag" key={t}>{t}</span>)}
        </div>}
    </Tag>
}
