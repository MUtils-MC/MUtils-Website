import React, {useState} from "react";
import Popup from "reactjs-popup";

export default function AccountInfo({accountInfo, profileManager, update}) {
    const [hideKey, setHideKey] = useState(true)
    const [error, setError] = useState(false)

    function submit(e, close) {
        if (e.key !== "Enter") return
        const name = e.target.value
        if (name.length >= 64) return
        profileManager.setMCName(name).then(ok => {
            if (!ok) return setError(true)
            close()
            update()
        })
    }

    return <section className="stack">
        <h2 className="mc label">Account</h2>
        {accountInfo.mcUUID == null && <Popup modal nested trigger={
            <button type="button" className="plate-critical prose" style={{textAlign: "left", font: "inherit", cursor: "pointer"}}>
                <h3 className="mc">Minecraft account not linked</h3>
                <p>Linking servers only works with a connected Minecraft account. Click here to link it.</p>
            </button>
        }>
            {close => <div className="modal">
                <h2 className="mc">Link Minecraft account</h2>
                <p>Link your Minecraft account to use MUtils in Minecraft. Afterwards you can connect servers or use all premium
                    features, even in single player (needs Ultimate). The name can not be changed later.</p>
                {error && <p className="error">Invalid Minecraft account.</p>}
                <label className="stack" style={{gap: 6}}>
                    <span>Minecraft name, then press Enter</span>
                    <input className="input" autoFocus onKeyDown={e => submit(e, close)}/>
                </label>
            </div>}
        </Popup>}
        <div className="plate table-wrap">
            <table className="table account-table">
                <tbody>
                <tr><td>Created</td><td>{new Date(accountInfo.created).toLocaleDateString("de-DE")}</td></tr>
                <tr><td>Discord ID</td><td>{accountInfo.dcID}</td></tr>
                <tr><td>Email</td><td>{accountInfo.email}</td></tr>
                <tr><td>Key</td><td>
                    <code>{hideKey ? "*****-*****-*****" : accountInfo.key}</code>
                    <button type="button" className="btn key-toggle" onClick={() => setHideKey(!hideKey)}>{hideKey ? "Show" : "Hide"}</button>
                </td></tr>
                <tr><td>Minecraft UUID</td><td>{accountInfo.mcUUID ?? "Not linked"}</td></tr>
                </tbody>
            </table>
        </div>
    </section>
}
