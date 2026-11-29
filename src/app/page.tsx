"use client";

import * as React from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { LogoStripSection } from "@/components/sections/logo-strip-section";
import { EdgeFeaturesSection } from "@/components/sections/edge-features-section";
import { CompetenciesSection } from "@/components/sections/competencies-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { AboutSpotlightSection } from "@/components/sections/about-spotlight-section";
import { EngagementsSection } from "@/components/sections/engagements-section";
import { BottomCtaSection } from "@/components/sections/bottom-cta-section";
import { CaseStudyModal } from "@/components/modals/case-study-modal";
import { ContactModal } from "@/components/modals/contact-modal";
import {
  DEEP_DIVE_PROJECTS,
  FEATURED_PROJECTS,
  SIMULATION_PROJECTS,
  type ProjectItem,
} from "@/data/projects";

const ALL_PROJECTS = [
  ...FEATURED_PROJECTS,
  ...DEEP_DIVE_PROJECTS,
  ...SIMULATION_PROJECTS,
];

export default function PortfolioPage() {
  const [contactOpen, setContactOpen] = React.useState(false);
  const [contactScope, setContactScope] = React.useState<string | undefined>();
  const [selectedProject, setSelectedProject] =
    React.useState<ProjectItem | null>(null);

  const handleOpenContact = (presetScope?: string) => {
    setContactScope(presetScope);
    setContactOpen(true);
  };

  const handleSelectProjectById = (id: string) => {
    const found = ALL_PROJECTS.find((p) => p.id === id);
    if (found) setSelectedProject(found);
  };

  return (
    <>
      <Navbar onOpenContact={() => handleOpenContact()} />

      <main className="min-h-screen overflow-hidden bg-background">
        <HeroSection
          onOpenContact={() => handleOpenContact()}
          onSelectProject={handleSelectProjectById}
        />
        <LogoStripSection />
        <EdgeFeaturesSection />
        <CompetenciesSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <AboutSpotlightSection />
        <EngagementsSection onOpenContact={handleOpenContact} />
        <BottomCtaSection onOpenContact={() => handleOpenContact()} />
      </main>

      <Footer onOpenContact={() => handleOpenContact()} />

      <CaseStudyModal
        project={selectedProject}
        open={Boolean(selectedProject)}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      />

      <ContactModal
        open={contactOpen}
        onOpenChange={setContactOpen}
        initialScope={contactScope}
      />
    </>
  );
}
