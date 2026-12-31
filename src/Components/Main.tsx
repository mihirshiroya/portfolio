import Clockwork from "./clockwork";
import KeywordBands from "./keyword-bands";
import GitHubActivity from "./github-activity";
import { PixelDivider } from "./Ui/pixel-divider";
import React from "react";
import Section from "./section";
import { ProfileHeader, PersonalInfo, MoreInfo } from "./profile-header";
import Title from "./title";
import { ExperienceSection } from "./experience-section";
import Socials from "./socials";
import Footer from "./Footer";
import Education from "./education";
import ProjectsSection from "./project-section";
import SkillSection from "./skill-section";

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = () => {
  return (
    <div className="no-scrollbar">

      {/* Middle content container */}
      <Section>
        <ProfileHeader />
      </Section>
      <Section>
        <PixelDivider />
      </Section>
      <Section>
        <PersonalInfo />
      </Section>
      <Title title="<About/>" />
      <Section>
        <MoreInfo />
      </Section>
      <Title title="<Experience/>" />
      <Section>
        <ExperienceSection />
      </Section>
      <Title title="<Education/>" />
      <Section>
        <Education />
      </Section>
       <Title title="<Skills/>" />
          <Section>
        <SkillSection/>
      </Section>
         <Title title="<Projects/>" />
        <Section>
        <ProjectsSection/>
      </Section>
      <Title title="<GitHub Activity/>" />
      <Section>
        <GitHubActivity />
      </Section>
      <Title title="<Socials/>" />
      <Section>
        <Socials />
      </Section>
      <Section>
        <PixelDivider />
        <Clockwork />
        <KeywordBands />
        <Footer />
      </Section>
      

      {/* Vertical borders */}
      {/* <div className="relative -right-px col-start-2 row-span-full row-start-1 border-x border-x-(--pattern-fg)
        bg-[image:repeating-linear-gradient(315deg,_var(--pattern-fg)_0,_var(--pattern-fg)_1px,_transparent_0,_transparent_50%)]
        bg-[size:10px_10px] bg-fixed" />
        
      <div className="relative -left-px col-start-4 row-span-full row-start-1 
        border-x border-x-[var(--color-primary)]
        bg-[image:repeating-linear-gradient(315deg,var(--color-primary)_0,var(--color-primary)_1px,transparent_0,transparent_50%)] 
        bg-[size:10px_10px] bg-fixed" /> */}

      {/* Horizontal borders */}
      {/* <div className="relative -bottom-px col-span-full col-start-1 row-start-2 h-px bg-(--pattern-fg)" />
      <div className="relative -top-px col-span-full col-start-1 row-start-4 h-px bg-(--pattern-fg)" /> */}
    </div>
  );
};

export default MainLayout;
