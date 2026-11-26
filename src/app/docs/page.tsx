import { Metadata } from "next";
import { Fragment } from "react";

import Widget from "@/components/Widget/Widget";
import ArticlePage from "@/layouts/ArticlePage/ArticlePage";
import Page from "@/layouts/Page";

import { capitalize } from "@/util/string";
import { arrayHasVisibleDocs, getDocsInCategories } from "./docs";

import "./style.css";

export const metadata: Metadata = {
    title: "Documentation",
    description: "Some documentation of my projects and me"
}

export default async function DocsHomePage() {
    const categorizedDocs = await getDocsInCategories();
    const infoCategory = categorizedDocs[0];

    infoCategory.docs.unshift({
        "title": "Contact",
        "description": "Different ways to contact me and some other extra information.",
        "markdown": "",
        slug: ["/contact"]
    });


    infoCategory.docs.unshift({
        "title": "About me",
        "description": "Some basic info about me :P",
        "markdown": "",
        slug: ["/about"]
    });


    return (
        <Page homeUrl="" category="Docs">
            <ArticlePage title="Documentation">
                <h1 id="welcome-to-my-documentation">Welcome to my documentation</h1>
                <p>
                    Here you can find some information about my projects
                    and me.
                    It can also serve the purpose of a blog. 
                </p>
                <p>
                    Most docs can also be viewed as plain markdown text, by adding <b>.md</b> at the end of the URL.
                </p>

                <div id="doc-list">
                    {
                        categorizedDocs.map((category) => {
                            if(!arrayHasVisibleDocs(category.docs)) {
                                return;
                            }

                            return (
                            <Fragment key={category.name}>
                            
                                <h2 id={category.name}>{capitalize(category.name)}</h2>
                                <div className="widget-container">
                                    {
                                        category.docs.map((doc) => {
                                            if(doc.hidden) {
                                                return;
                                            }

                                            return <Widget title={doc.title} url={doc.slug.join("/")} key={doc.title}>
                                                {doc.description || "No Description"}
                                            </Widget>
                                        })
                                    }
                                </div>
                            </Fragment>
                            )
                        })
                    }
                </div>
                
                <h2 id="external">External docs</h2>
                <ul>
                    <li><a href="https://github.com/Wolfyxon/lover/wiki">Lover documentation</a></li>
                    <li><a href="https://github.com/Wolfyxon/GodotTogether/wiki">GodotTogether documentation</a></li>
                </ul>
            </ArticlePage>
        </Page>
    )
}