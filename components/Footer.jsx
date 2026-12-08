import React from "react";
import Link from "next/link";

export default function Footer() {
    return <footer className="floor">
        <div className="plate">
            <span className="mc" style={{fontSize: 20}}>© {new Date().getFullYear()} MUtils</span>
            <nav aria-label="Footer">
                <Link href="/legal/privacy">Privacy</Link>
                <Link href="/legal/imprint">Imprint</Link>
                <Link href="/legal/tos">Terms of Service</Link>
                <a href="https://modrinth.com/user/Miraculixx" target="_blank" rel="noopener noreferrer">Modrinth</a>
                <a href="https://github.com/MUtils-MC" target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href="https://dc.mutils.net" target="_blank" rel="noopener noreferrer">Discord</a>
            </nav>
            <button type="button" className="btn" onClick={() => window.scrollTo({top: 0})}>Back to top</button>
        </div>
    </footer>
}
