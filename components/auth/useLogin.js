import {useEffect, useState} from "react";
import LoginDataCache from "./LoginDataCache";
import {loadData} from "./ReceiveData";

export default function useLogin() {
    const [loggedIn, setLoggedIn] = useState(undefined)

    useEffect(() => {
        const token = localStorage.getItem("dc_token")
        if (token == null || token === "null") return setLoggedIn(false)
        if (LoginDataCache.avatar != null) return setLoggedIn(true)
        loadData(token, () => setLoggedIn(true))
    }, [])

    return loggedIn
}

export const avatarUrl = () => `https://cdn.discordapp.com/avatars/${LoginDataCache.id}/${LoginDataCache.avatar}`
