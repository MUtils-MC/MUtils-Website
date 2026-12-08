import { useEffect } from "react";
import { useRouter } from "next/router";
import LoginDataCache from "../../components/auth/LoginDataCache";
import Meta from "../../components/Meta";

function LogOut() {
    const { push } = useRouter()

    useEffect(() => {
        push("/overview")
        localStorage.removeItem("dc_token")
        LoginDataCache.id = null
        LoginDataCache.username = null
        LoginDataCache.discriminator = null
        LoginDataCache.avatar = null
        LoginDataCache.banner = null
        LoginDataCache.email = null
        LoginDataCache.key = null
    }, []);

    return <>
        <Meta title="MUtils · Log out" noindex/>
        <span style={{color:"white"}}>Logging out...</span>
    </>
}

export default LogOut