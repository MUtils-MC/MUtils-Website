import React, {useEffect, useRef} from "react";
import Icon from "./Icon";

export default function Hero({title, project, children}) {
    const bg = useRef(null)
    const content = useRef(null)

    useEffect(() => {
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
        let frame = 0
        const update = () => {
            frame = 0
            if (!bg.current || !content.current) return
            const y = Math.min(window.scrollY, 900)
            bg.current.style.transform = `translate3d(0, ${-y / 8}px, 0)`
            content.current.style.transform = `translate3d(0, ${y * 0.6}px, 0)`
            content.current.style.opacity = String(Math.max(0, 1 - y / 520))
        }
        const onScroll = () => frame ||= requestAnimationFrame(update)
        window.addEventListener("scroll", onScroll, {passive: true})
        update()
        return () => {
            window.removeEventListener("scroll", onScroll)
            cancelAnimationFrame(frame)
        }
    }, [])

    return <header className="hero">
        <div className="hero-bg landscape" ref={bg} aria-hidden="true"/>
        <div className="hero-content" ref={content}>
            {children ?? <>
                {project && <Icon project={project} hero/>}
                <h1 className="mc">{title}</h1>
            </>}
        </div>
        <div className="surface" aria-hidden="true"/>
    </header>
}
