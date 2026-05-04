"use client";

import { useEffect, useState } from "react";
import AboutSection from "./about-section";
import ContactSection from "./contact-section";
import ExperienceSection from "./experience-section";
import PortfolioHome from "./portfolio-home";
import ProjectsSection from "./projects-section";
import RandomSection from "./random-section";
import SkillsSection from "./skills-section";
import Navbar from "./utils/navbar";

const NAV_ITEMS = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About me", href: "#about" },
  { label: "Contact me", href: "#contact" },
  { label: "Random", href: "#random" },
] as const;

const SECTION_IDS = [
  "top",
  "experience",
  "projects",
  "skills",
  "about",
  "contact",
  "random",
] as const;

type SectionId = (typeof SECTION_IDS)[number];

export default function PortfolioPage() {
  const [activeSection, setActiveSection] = useState<SectionId>("top");

  useEffect(() => {
    const sections = SECTION_IDS.map((id) =>
      document.getElementById(id),
    ).filter(Boolean) as HTMLElement[];
    const NAVBAR_HEIGHT = 60;
    const ACTIVE_OFFSET = NAVBAR_HEIGHT + 24;

    const updateActiveSection = () => {
      let nextSection: SectionId = "top";

      for (const section of sections) {
        const { top, bottom } = section.getBoundingClientRect();

        if (top <= ACTIVE_OFFSET && bottom >= ACTIVE_OFFSET) {
          nextSection = section.id as SectionId;
          break;
        }

        if (top < ACTIVE_OFFSET) {
          nextSection = section.id as SectionId;
        }
      }

      setActiveSection((current) =>
        current === nextSection ? current : nextSection,
      );
    };

    updateActiveSection();

    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    window.addEventListener("hashchange", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      window.removeEventListener("hashchange", updateActiveSection);
    };
  }, []);

  return (
    <>
      <Navbar items={NAV_ITEMS} activeSection={activeSection} />
      <main className="min-h-screen pb-15 text-white lg:pb-0">
        <PortfolioHome />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <AboutSection />
        <ContactSection />
        <RandomSection />
      </main>
    </>
  );
}
