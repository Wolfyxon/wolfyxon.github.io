import * as fs from "fs";
import { Metadata } from "next";

import "./page.css";

export const metadata: Metadata = {
    title: "Parodie OSE",
    description: "Strona z parodiami blokady Ogólnopolskiej Sieci Edukacyjnej"   
}

const dir = "src/app/ose/";

const best = [
    "gierek",
    "pis",
    "kkp",
    "sans",
    "smilelandia"
];

export default function OseHomePage() {
    return (
        <>
            <h1>Ta strona zawiera parodie OSE ☹</h1>
            
            <div id="links">
                <strong>Najlepsze</strong>

                {best.map((v) => {
                    return <a href={"./" + v} key={v}>{v}</a>
                })}

                <strong>Inne</strong>

                {getPages().map((v) => {
                    return <a href={"./" + v} key={v}>{v}</a>
                })}
            </div>
            
            <a href="/">Strona główna</a>

            <p>
                Nie chciało mi się stylować tej strony. 
                Po prostu wybierz co chcesz.
            </p>

            <h2>Stało się</h2>
            <p>Ten dzień nadszedł. Zablokowali moją własną stronę XDDDDD</p>

            <a href="/assets/img/ose/blocked.webp">
                <img 
                    src="/assets/img/ose/blocked.webp" 
                    width="400px" 
                    height="200px" 
                    id="screenshot"
                    alt="Screenshot"
                />
            </a>

        </>
    )
}

function getAllPages(): string[] {
    const res: string[] = [];

    fs.readdirSync(dir).forEach((v) => {
        if(fs.statSync(dir + v).isDirectory()) {
            res.push(v);
        }
    });

    return res;
}

function getPages(): string[] {
    return getAllPages().filter((v) => !best.includes(v));
}