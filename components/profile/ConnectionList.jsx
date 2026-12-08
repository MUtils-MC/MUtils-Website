import React from "react";
import Link from "next/link";
import Popup from "reactjs-popup";
import {AiFillDelete, AiFillEdit} from "react-icons/ai";

function Connection({connection: c, profileManager, update}) {
    return <div className="connection">
        <div>
            <h3 className="mc">{c.name ?? <i>Unnamed</i>}</h3>
            <p>IP {c.ip} · created {new Date(c.created).toLocaleDateString("de-DE")}</p>
        </div>
        <div className="actions">
            <Popup modal nested trigger={<button type="button" className="btn icon-btn" aria-label="Rename server"><AiFillEdit/></button>}>
                {close => <div className="modal">
                    <h2 className="mc">Rename server</h2>
                    <p>The name helps you organize connections and is only visible on your dashboard.</p>
                    <label className="stack" style={{gap: 6}}>
                        <span>New name, then press Enter</span>
                        <input className="input" autoFocus defaultValue={c.name} onKeyDown={e => {
                            if (e.key !== "Enter" || e.target.value.length >= 64) return
                            profileManager.renameConnection(c.ip, e.target.value).then(() => {
                                close()
                                update()
                            })
                        }}/>
                    </label>
                </div>}
            </Popup>
            <Popup modal nested trigger={<button type="button" className="btn icon-btn" aria-label="Delete server"><AiFillDelete/></button>}>
                {close => <div className="modal">
                    <h2 className="mc">Delete server</h2>
                    <p>Delete {c.ip}{c.name && ` (${c.name})`}? All settings are reset and premium features become unavailable.
                        You can only delete 3 connections per week.</p>
                    <div className="actions">
                        <button type="button" className="btn" onClick={close}>Cancel</button>
                        <button type="button" className="btn" style={{color: "var(--red)"}} onClick={() => profileManager.deleteConnection(c.ip).then(() => {
                            close()
                            update()
                        })}>Delete</button>
                    </div>
                </div>}
            </Popup>
        </div>
    </div>
}

export default function ConnectionList({connections: data, profileManager, update}) {
    const connections = Array.isArray(data) ? data : []
    return <section className="stack">
        <h2 className="mc label">Connections</h2>
        {connections.length === 0
            ? <div className="plate prose">
                <p>You don&apos;t have any connected servers. Use <code>/&lt;main-command&gt; login &lt;key&gt;</code> on your server to
                    connect it. See the <Link href="/help">Q&amp;A</Link> for the right command, or get a license in
                    the <Link href="/shop">shop</Link>.</p>
            </div>
            : <div className="plate entries">{connections.map(c => <Connection key={c.ip} connection={c} profileManager={profileManager} update={update}/>)}</div>}
    </section>
}
