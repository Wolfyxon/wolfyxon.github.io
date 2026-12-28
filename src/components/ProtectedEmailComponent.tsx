"use client";

import { getEmailAsync } from "@/data/protectedEmail";
import { useEffect, useState } from "react";

export default function ProtectedEmailLink() {
    const [decrypted, setDecrypted] = useState(false);
    const [emailText, setEmailText] = useState("<Enable JavaScript>");
    
    function isBot(): boolean {
        const basic = (
            typeof window === "undefined" ||
            typeof navigator === "undefined" ||
            typeof document === "undefined" ||

            !window.document ||

            navigator.webdriver === true ||

            !navigator.languages ||
            navigator.languages.length == 0
        );

        if(basic) {
            return true;
        }

        const susWindowKeys = [
            "__playwright",
            "__puppeteer",
            "_phantom",
        ];

        for(const key of susWindowKeys) {
            if(key in window) {
                return true;
            }
        }

        return false;
    }

    useEffect(() => {
        if(isBot()) {
            setEmailText("youmightbeabot@example.com");
            return;
        }

        getEmailAsync().then((v) => {
            if(v) {
                setEmailText(v);
                setDecrypted(true);
            } else {
                setEmailText("<failed to decrypt>");
            }
        });
    }, []);

    return (
        decrypted 
        ? <a href={"mailto:" + emailText} translate="no" data-nosnippet>{emailText}</a>
        : <span>{emailText}</span>
    )
}
