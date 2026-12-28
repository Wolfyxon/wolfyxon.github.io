
import { ReactNode } from "react";
import { DISCORD_INVITE } from "@/globalData";

import "./Footer.css";
import ProtectedEmailLink from "@/components/ProtectedEmailComponent";

export default function Footer() {
    return (    
        <footer>
            <div id="footer-columns">
                <Column title="Repository">
                    <a href="https://github.com/Wolfyxon/wolfyxon.github.io">Source code</a>
                    <a href="https://github.com/Wolfyxon/wolfyxon.github.io/issues">Bugs & suggestions</a>
                </Column>

                <Column title="Tools">
                    <a href="/tools/player">Player</a>
                    <a href="/tools/slideshow">Slideshow</a>
                    <a href="/tools/pgp">PGP</a>
                </Column>

                <Column title="Funny">
                    <a href="/ose">OSE</a>
                    <a href="/archive/lighter/tgdod">Lighter</a>
                    <a href="/sikamdopralki">pralka</a>
                </Column>

                <Column title="Contact">
                    <ProtectedEmailLink/>
                    <a href={DISCORD_INVITE}>Discord</a>
                    <a href="/assets/pgp.txt">PGP key</a>
                </Column>
            </div>
            
            <p>This website is licensed under <a href="https://github.com/Wolfyxon/wolfyxon.github.io/blob/main/LICENSE">GPL-3.0</a>.</p>
            <p>Shoutout to <a href="https://ose.gov.pl/">OSE</a> for blocking it <a href="/assets/img/ose/blocked.webp">(screenshot)</a> &lt;3</p>
            <p>Made by Wolfyxon. Handcrafted with real human intelligence (and stupidity).</p>
        </footer>
    );
}

function Column(props: {title: string, children: ReactNode}) {
    return (
        <div className="footer-column">
            <div className="footer-column-title">{props.title}</div>
            {props.children}
        </div>
    )
}