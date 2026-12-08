import React from "react";
import Link from "next/link";
import DisplayBox from "../DisplayBox";

export const stylePreview = (s) => <div className="style-preview">
    <div className="primary" dangerouslySetInnerHTML={{__html: s.color}}/>
    <div dangerouslySetInnerHTML={{__html: s.colorSec}}/>
</div>

export default function StyleList({colors, onSelect}) {
    return <section className="stack">
        <h2 className="mc label">Styles</h2>
        <div className="plate prose">
            <p>Styles are color schemes that change how MUtils looks. Collect more by joining events on
                our <a href="https://dc.mutils.net" target="_blank" rel="noopener noreferrer">Discord</a> or by supporting us.
                See <Link href="/styles">all styles</Link>. Click a style to select it.</p>
        </div>
        <div className="grid">
            {colors.unlockedStyles.map(s => <DisplayBox key={s.type} name={s.name} desc={s.desc} preview={stylePreview(s)}
                                                        selected={colors.selected === s.type} onClick={() => onSelect(s.type)}/>)}
        </div>
    </section>
}
