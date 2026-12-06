import "./style.css";

export type ProjectProps = {
    title: string,
    description: string,
    thumbnail: string,
    links: Record<string, string>,
    children?: any
};

export default function Project(props: ProjectProps) {
    const thumbnailElm = <img className="project-thumbnail" src={props.thumbnail} alt="Thumbnail"/>    

    return (
        <div className="project">
            <div className="project-text">
                <div className="project-title">{props.title}</div>
                <div className="project-description">{props.description}</div>

                <div className="project-sub">
                    {
                        props.links ?
                        Object.entries(props.links).map(([name, url]) => 
                            <a href={url} key={name} target="_blank">{name}</a>
                        )
                        : null
                    }
                    {props.children}
                </div>
            </div>

            {
                (props.links && Object.entries(props.links)[0] !== undefined)
                ?
                    <a 
                        className="project-thumbnail-container"
                        href={Object.entries(props.links)[0][1]}
                        target="_blank"
                    >
                        {thumbnailElm}
                    </a>   
                :
                <div className="project-thumbnail-container">
                    {thumbnailElm}
                </div>
            }
        </div>
    )
}
