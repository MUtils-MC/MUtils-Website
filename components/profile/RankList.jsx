import React, {useState} from "react";
import Link from "next/link";
import Popup from "reactjs-popup";

const ADMIN_DC_ID = "341998118574751745"

const formatDate = (millis) => new Date(millis).toLocaleDateString("de-DE")

function RankRequestModal({title, description, submitLabel, close, onSubmit, children}) {
    const [email, setEmail] = useState("")
    const [result, setResult] = useState(null)
    const [busy, setBusy] = useState(false)

    function submit(e) {
        e.preventDefault()
        if (busy || !email.trim()) return
        setBusy(true)
        onSubmit(email.trim()).then(res => {
            setBusy(false)
            setResult(res)
        })
    }

    return <form className="modal" onSubmit={submit}>
        <h2 className="mc">{title}</h2>
        <p>{description}</p>
        <label className="stack" style={{gap: 6}}>
            <span>Email of the MUtils account</span>
            <input className="input" type="email" autoFocus value={email} onChange={e => setEmail(e.target.value)}/>
        </label>
        {children}
        {result && <p className={result.success ? "success" : "error"}>{result.message}</p>}
        <div className="actions">
            <button type="button" className="btn" onClick={close}>Close</button>
            <button type="submit" className="btn" disabled={busy}>{submitLabel}</button>
        </div>
    </form>
}

function GiftModal({profileManager, giftInfo, close, update}) {
    return <RankRequestModal title="Gift MUtils Lite" submitLabel="Gift" close={close}
                             description={`Give a friend 7 days of MUtils Lite. They need a MUtils account with this email. You have ${giftInfo.remaining} of 3 gifts left.`}
                             onSubmit={email => profileManager.giftLite(email).then(res => {
                                 update()
                                 return res
                             })}/>
}

function GrantModal({profileManager, close, update}) {
    const [type, setType] = useState("Lite")
    const [days, setDays] = useState("")
    return <RankRequestModal title="Grant rank" submitLabel="Grant" close={close}
                             description="Admin only. Grants any rank to an account, leave days empty for a permanent rank."
                             onSubmit={email => profileManager.grantRank(email, type, days.trim()).then(res => {
                                 update()
                                 return res
                             })}>
        <label className="stack" style={{gap: 6}}>
            <span>Rank</span>
            <select className="input" value={type} onChange={e => setType(e.target.value)}>
                <option value="Lite">Lite</option>
                <option value="Ultimate">Ultimate</option>
            </select>
        </label>
        <label className="stack" style={{gap: 6}}>
            <span>Days (empty = never expires)</span>
            <input className="input" type="number" min="1" max="36500" value={days} onChange={e => setDays(e.target.value)}/>
        </label>
    </RankRequestModal>
}

export default function RankList({ranks: data, giftInfo, profileManager, dcID, update}) {
    const ranks = Array.isArray(data) ? data : []
    const isAdmin = String(dcID) === ADMIN_DC_ID
    return <section className="stack">
        <h2 className="mc label">Ranks</h2>
        {ranks.length === 0
            ? <div className="plate prose">
                <p>You don&apos;t have an active rank. Get a license in the <Link href="/shop">shop</Link>.</p>
            </div>
            : <div className="plate entries">{ranks.map((r, i) => <div key={i} className="connection">
                <div>
                    <h3 className="mc">{r.type}</h3>
                    <p>{r.slots} slots · since {formatDate(r.created)} · {r.expire ? `expires ${formatDate(r.expire * 1000)}` : "never expires"}</p>
                </div>
            </div>)}</div>}
        {(giftInfo?.canGift || isAdmin) && <div className="rank-actions">
            {giftInfo?.canGift && <Popup modal nested trigger={<button type="button" className="btn gold" disabled={giftInfo.remaining === 0}>
                Gift Lite ({giftInfo.remaining} left)
            </button>}>
                {close => <GiftModal profileManager={profileManager} giftInfo={giftInfo} close={close} update={update}/>}
            </Popup>}
            {isAdmin && <Popup modal nested trigger={<button type="button" className="btn">Grant rank</button>}>
                {close => <GrantModal profileManager={profileManager} close={close} update={update}/>}
            </Popup>}
        </div>}
    </section>
}
