"use client";

import { ElmBase, classJoin, condiClass } from "@/util/dom";
import "./Badge.css";
import { useEffect, useRef, useState } from "react";

export default function Badge(props: {
    icon: string, 
    alt: string, 
    translate?: "no" | "yes",
    onClick?: () => any | void
} & ElmBase) {
    const [selected, setSelected] = useState(false);

    const imgfRef = useRef<HTMLImageElement>(null);
    const labelRef = useRef<HTMLDivElement>(null);

    function click() {
        setSelected(!selected);
    }

    useEffect(() => {
        document.addEventListener("selectionchange", (e) => {
            const sel = document.getSelection();

            if(!sel) {
                return;
            }

            const nowSelected = (
                (sel.focusNode && sel.focusNode.parentElement == labelRef.current) ||

                sel.containsNode(labelRef.current!) || 
                sel.containsNode(imgfRef.current!)
            );

            if(nowSelected) {
                console.log("hey!")
            }
            
            setSelected(nowSelected);
        });
    }, []);

    return (
        <div 
            className={condiClass({
                "badge": true, 
                "selected": selected,
                [props.className ?? ""]: props.className,
            })}
            id={props.id} 
            onClick={click}
            style={props.onClick ? {cursor: "pointer"} : undefined}
        >
            <img 
                className="badge-img" 
                src={"/assets/img/icons/" + props.icon} 
                alt={props.alt} 
                ref={imgfRef}
            />
            
            <div 
                className="badge-label"
                translate={props.translate ?? "no"}
                ref={labelRef}
            >
                {props.alt}
            </div>
        </div>
    );
}
