import Page from "@/layouts/Page";
import SocialBadge, { websites } from "@/components/badges/SocialBadge";
import FancyHeading from "@/components/FancyHeading/FancyHeading";
import Saul from "@/components/Saul/Saul";

import ProjectList from "./ProjectList/ProjectList";
import Experience from "./Experience";
import Wolf from "./Wolf/Wolf";
import Person from "./Person";
import Apple from "./ElementBadApple/Apple";
import LinkHoverEasterEgg from "./LinkHoverEasterEgg/LinkHoverEasterEgg";

import "@/css/animations.css";
import "@/css/home.css";

const extraHead = <>
  <link 
    rel="preload"
    href="/assets/img/home/banner.webp"
    type="image/webp"
    as="image"
    fetchPriority="high" 
  />
</>

export default function HomePage() {
  return (
    <Page category="Home" head={extraHead}>
        <Saul/>
        <LinkHoverEasterEgg/>
        
        <div id="banner" role="banner">
          {/*<CodeBackground file="src/app/page.tsx" />*/}
          <div className="observing anim-obs-left">
            <div id="banner-text">
                  <h1>
                      Hi, I'm Wolfyxon
                  </h1>
                  <p id="banner-text-about">
                      I love programming and dealing with all kinds of software.
                      I'm also new to electronics, music and art.
                  </p>

                  <div id="banner-links">
                    <a href="/about">About</a> | <a href="/contact">Contact</a> | <a href="/docs">Docs</a>
                  </div>

                  <div id="socials">
                      <SocialBadge site={websites.github} link="Wolfyxon" />
                      <SocialBadge site={websites.youtube} link="@Wolfyxon" />
                      {/*<SocialBadge site={websites.soundcloud} link="Wolfyxon" />*/}
                      <SocialBadge site={websites.discord} link="RztUGCK" />
                  </div>
              </div>

              <img src="/assets/img/Wolfyxon.webp" id="banner-logo" alt="Wolfyxon logo" fetchPriority="high" />
          </div>
      </div>
      
      <div id="projects">
          <FancyHeading>Featured projects</FancyHeading>

          <ProjectList />
          <a href="https://github.com/Wolfyxon?tab=repositories" className="important-link" target="_blank">
            See all my public projects on GitHub
            </a>
      </div>

      <FancyHeading>Experience</FancyHeading>
      <Experience />
      
      <div id="people">
          <FancyHeading>Featured people</FancyHeading>

          <div id="people-list">
              <Person 
                name="KaroleusPL" 
                description="Experienced musician, artist and beginner game developer. Also my best friend."
                thumbnail="/assets/img/people/karoleus_pl.webp"
                website="https://karoleuspl.github.io"
                >
                
                <SocialBadge site={websites.youtube} link="@KaroleusPL" />
                <SocialBadge site={websites.spotify} link="3ZwdBLVOdjFpk0knPOcbam" />
                <SocialBadge site={websites.github} link="karoleuspl" />
                <SocialBadge site={websites.x} link="KaroleusPL" />
                <SocialBadge site={websites.deviantart} link="karoleusyt" />
              </Person>

              <Person 
                name="AramCZ" 
                description="Game developer, Linux and open source enthusiast. Creator of Hell Jump."
                thumbnail="/assets/img/people/AramCZ.webp"
                website="https://aramcz.is-a.dev"
                >
                
                <SocialBadge site={websites.github} link="AramCZdev" />
                <SocialBadge site={websites.bluesky} link="aramcz.is-a.dev" />
                <SocialBadge site={websites.youtube} link="@PurpleControllerGames" />
              </Person>
          </div>
      </div>
      
      <Wolf/>
      <Apple/>
    </Page>
  );
}
