import React from "react";

export function DocsNav({items}) {
    return <nav className="docs-nav plate" aria-label="Documentation">
        <ul>{items.map(([id, name]) => <li key={id}><a href={"#" + id}>{name}</a></li>)}</ul>
    </nav>
}

// scope: "global" | "both" (global + personal)
export function Command({title, cmd, perm, scope, open, children}) {
    return <details className="entry" open={open}>
        <summary>
            <span className="arrow" aria-hidden="true"/>
            <span className="entry-title">{title}</span>
            {cmd && <code className="entry-cmd">{cmd}</code>}
        </summary>
        <div className="entry-body">
            {children}
            {(perm || scope) && <div className="entry-meta">
                {scope && <span className="tag global">GLOBAL</span>}
                {scope === "both" && <span className="tag personal">PERSONAL</span>}
                {perm && <><span>Permission</span><code className="perm">{perm}</code></>}
            </div>}
        </div>
    </details>
}

export function Args({rows, head = ["Argument", "Description"]}) {
    return <div className="table-wrap">
        <table className="table">
            <thead><tr>{head.map(h => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>{rows.map(([a, ...rest]) => <tr key={a}><td><code>{a}</code></td>{rest.map((r, i) => <td key={i}>{r}</td>)}</tr>)}</tbody>
        </table>
    </div>
}
