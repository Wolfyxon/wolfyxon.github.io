import LinkBadge from "./LinkBadge";

export type WebsiteData = {
    url: string,
    name: string,
    icon: string,
}

export const websites: {[id: string]: WebsiteData} = {
    "github": {
        url: "github.com",
        name: "GitHub",
        icon: "github.svg"
    },
    "youtube": {
        url: "youtube.com",
        name: "YouTube",
        icon: "youtube.svg"
    },
    "spotify": {
        url: "open.spotify.com/artist",
        name: "Spotify",
        icon: "spotify.svg"
    },
    "soundcloud": {
        url: "soundcloud.com",
        name: "SoundCloud",
        icon: "soundcloud.webp"
    },
    "discord": {
        url: "discord.gg",
        name: "Discord",
        icon: "discord.svg"
    },
    "deviantart": {
        url: "www.deviantart.com",
        name: "DeviantArt",
        icon: "deviantart.svg"
    },
    "x": {
        url: "x.com",
        name: "X (Twitter)",
        icon: "x.webp"
    },
    "bluesky": {
        url: "bsky.app/profile",
        name: "BlueSky",
        icon: "BlueSky.svg"
    }
}

export default function SocialBadge(data: {site: WebsiteData, link: string}) {
    const url = `https://${data.site.url}/${data.link}`;
    const icon = `social/${data.site.icon}`;

    return <LinkBadge url={url} icon={icon} alt={data.site.name} />
}