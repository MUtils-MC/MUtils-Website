import React, {useEffect, useState} from "react";
import {useRouter} from "next/router";
import Layout from "../components/Layout";
import StyleList from "../components/profile/StyleList";
import ConnectionList from "../components/profile/ConnectionList";
import RankList from "../components/profile/RankList";
import AccountInfo from "../components/profile/AccountInfo";
import ProfileManager from "../components/profile/ProfileManager";
import LoginDataCache from "../components/auth/LoginDataCache";
import useLogin, {avatarUrl} from "../components/auth/useLogin";

export default function Profile() {
    const router = useRouter()
    const loggedIn = useLogin()
    const [manager, setManager] = useState(null)
    const [styles, setStyles] = useState(null)
    const [connections, setConnections] = useState(null)
    const [account, setAccount] = useState(null)
    const [ranks, setRanks] = useState(null)
    const [giftInfo, setGiftInfo] = useState(null)

    useEffect(() => {
        if (loggedIn === false) router.push("/oauth/login")
        if (loggedIn && LoginDataCache.id != null) setManager(new ProfileManager(LoginDataCache.key, LoginDataCache.id))
    }, [loggedIn])

    const fetchStyles = () => manager.getStyles().then(setStyles)
    const fetchConnections = () => manager.getConnections().then(setConnections)
    const fetchAccount = () => manager.getAccountInfo().then(setAccount)
    const fetchRanks = () => {
        manager.getRanks().then(setRanks).catch(() => setRanks([]))
        manager.getGiftInfo().then(setGiftInfo).catch(() => setGiftInfo(null))
    }

    useEffect(() => {
        if (!manager) return
        fetchStyles()
        fetchConnections()
        fetchAccount()
        fetchRanks()
    }, [manager])

    const hero = <div className="profile-hero">
        {loggedIn ? <>
            <img src={avatarUrl()} alt=""/>
            <h1 className="mc">Welcome, {LoginDataCache.username}</h1>
        </> : <h1 className="mc">{loggedIn === false ? "Please log in" : "Loading…"}</h1>}
    </div>

    return <Layout title="Dashboard" noindex hero={hero}>
        {account ? <AccountInfo accountInfo={account} profileManager={manager} update={fetchAccount}/> : <p className="plate">Loading account…</p>}
        {ranks && <RankList ranks={ranks} giftInfo={giftInfo} profileManager={manager} dcID={LoginDataCache.id} update={fetchRanks}/>}
        {connections && <ConnectionList connections={connections} profileManager={manager} update={fetchConnections}/>}
    </Layout>
}
