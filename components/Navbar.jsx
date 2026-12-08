import React, {useEffect, useRef, useState} from "react";
import Link from "next/link";
import {useRouter} from "next/router";
import projects from "./projects";
import Icon from "./Icon";
import useLogin, {avatarUrl} from "./auth/useLogin";

const sectionOf = (href) => "/" + href.split("/")[1]

function Drop({id, label, current, ariaLabel, open, setOpen, children}) {
    const isOpen = open === id
    return <li className={isOpen ? "open" : ""}>
        <button type="button" className={"nav-link" + (current ? " current" : "")} aria-expanded={isOpen} aria-label={ariaLabel}
                onClick={() => setOpen(isOpen ? null : id)}>
            {label}<span className="chevron" aria-hidden="true"/>
        </button>
        <div className="dropdown plate">{children}</div>
    </li>
}

export default function Navbar() {
    const path = useRouter().asPath.split(/[?#]/)[0]
    const loggedIn = useLogin()
    const [open, setOpen] = useState(null)
    const [drawer, setDrawer] = useState(false)
    const ref = useRef(null)

    useEffect(() => {
        setOpen(null)
        setDrawer(false)
    }, [path])

    useEffect(() => {
        const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(null)
        const onKey = (e) => {
            if (e.key !== "Escape") return
            setOpen(null)
            setDrawer(false)
        }
        document.addEventListener("pointerdown", onDown)
        document.addEventListener("keydown", onKey)
        return () => {
            document.removeEventListener("pointerdown", onDown)
            document.removeEventListener("keydown", onKey)
        }
    }, [])

    const inSection = (href) => path === href || path.startsWith(sectionOf(href) + "/")
    const premium = path === "/shop"
    const projectActive = projects.some(p => inSection(p.href))

    const projectItems = projects.map(p =>
        <Link key={p.id} href={p.href} className={"drop-item" + (inSection(p.href) ? " current" : "")}>
            <Icon project={p}/>{p.name}
        </Link>)
    const moreItems = [
        <Link key="help" href="/help" className={"drop-item" + (path === "/help" ? " current" : "")}>Q&amp;A</Link>,
        <a key="discord" href="https://dc.mutils.net" className="drop-item" target="_blank" rel="noopener noreferrer">Support on Discord</a>,
    ]
    const accountItems = loggedIn ? [
        <Link key="profile" href="/profile" className={"drop-item" + (path === "/profile" ? " current" : "")}>Dashboard</Link>,
        <Link key="logout" href="/oauth/logout" className="drop-item">Log out</Link>,
    ] : []

    return <nav className="navbar" ref={ref} aria-label="Main">
        <Link href="/" className="nav-brand mc">
            <img src="/images/icons/mutils500.png" alt=""/>MUTILS
        </Link>

        <ul className="nav-links">
            <li><Link href="/overview" className={"nav-link" + (path === "/overview" ? " current" : "")}>Overview</Link></li>
            <li><Link href="/download" className={"nav-link" + (path === "/download" ? " current" : "")}>Download</Link></li>
            <li><Link href="/shop" className={"nav-link gold" + (premium ? " current" : "")}>Premium</Link></li>
            <Drop open={open} setOpen={setOpen} id="projects" label="Projects" current={projectActive}>{projectItems}</Drop>
            <Drop open={open} setOpen={setOpen} id="more" label="More" current={path === "/help"}>{moreItems}</Drop>
            {loggedIn
                ? <Drop open={open} setOpen={setOpen} id="account" ariaLabel="Account" label={<img className="nav-avatar" src={avatarUrl()} alt=""/>} current={path === "/profile"}>{accountItems}</Drop>
                : <li><Link href="/oauth/login" className="btn">Log in</Link></li>}
        </ul>

        <button type="button" className="btn nav-toggle" aria-label={drawer ? "Close menu" : "Open menu"} aria-expanded={drawer}
                aria-controls="nav-drawer" onClick={() => setDrawer(!drawer)}>
            {drawer
                ? <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M2 2h4v4H2zM6 6h4v4H6zM10 10h4v4h-4zM14 14h4v4h-4zM14 2h4v4h-4zM10 6h4v4h-4zM6 10h4v4H6zM2 14h4v4H2z"/></svg>
                : <svg width="20" height="18" viewBox="0 0 20 18" fill="currentColor" aria-hidden="true"><path d="M0 1h20v3H0zM0 7.5h20v3H0zM0 14h20v3H0z"/></svg>}
        </button>

        <div id="nav-drawer" className="drawer" hidden={!drawer}>
            <div className="plate">
                <Link href="/overview" className="drop-item mc">Overview</Link>
                <Link href="/download" className="drop-item mc">Download</Link>
                <Link href="/shop" className="drop-item mc" style={{color: "var(--gold)"}}>Premium</Link>
                <p className="drop-label mc">PROJECTS</p>
                {projectItems}
                <p className="drop-label mc">MORE</p>
                {moreItems}
                {accountItems}
                {loggedIn === false && <Link href="/oauth/login" className="btn">Log in with Discord</Link>}
            </div>
        </div>
    </nav>
}
