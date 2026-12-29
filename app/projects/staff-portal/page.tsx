import { connectCategories } from "@/content/projectCategories";
import type { Metadata } from "next";
import ProjectStory from "@/components/ProjectStory";
import { ConnectVisual } from "@/components/ProjectVisual";

export const metadata: Metadata = {
  title: "MyAccess / Project Connect | Anna Kahrs",
  description: "Research, information architecture, and product design for UCSF’s employee application portal.",
};

export default function StaffPortalPage() {
  return (
    <ProjectStory
      categories={connectCategories}
      number="01"
      title="MyAccess / Project Connect"
      category="Product design · UCSF"
      headline={<>Everyday tools.<br /><em>Within reach.</em></>}
      summary="A familiar staff portal needed a new foundation. I led UX for finding applications, saving favorites, and getting back to everyday work."
      role="Lead UX Designer"
      scope="Research · Information architecture · Interaction design · Usability testing"
      visual={<ConnectVisual />}
      metrics={[
        { value: "86.2", label: "System Usability Scale score / 100" },
        { value: "≈93%", label: "Task success in usability testing" },
        { value: "42.4%", label: "App launches from pinned cards" },
      ]}
      metricNote="SUS and task success are usability test results. Pinned-card usage is post-launch Adobe CJA data, July 15–August 11, 2026; it describes usage, not a measured improvement over the old portal."
      problem="MyAccess had evolved beyond its original purpose. Staff needed to discover unfamiliar applications and quickly return to familiar ones, while application owners needed a consistent way to maintain useful information."
      contribution="I connected research, prototypes, and three rounds of usability testing with 14 participants. Working with teams across the organization, I shaped the homepage, App Library, application details, and administrative workflows."
      decisions={[
        {
          insight: "Search was a primary discovery behavior in testing.",
          decision: "Make finding an application the central task.",
          reason: "I prioritized search and filtering in the App Library. Application metadata and related search terms support the names and acronyms people actually use.",
        },
        {
          insight: "Participants preferred a list for scanning applications.",
          decision: "Support scanning, then reveal the details.",
          reason: "A list view makes applications easier to compare. The details drawer holds descriptions, support links, and access requirements without crowding the main view.",
        },
        {
          insight: "Returning to familiar tools is a different job from discovering new ones.",
          decision: "Give saved and pinned apps distinct roles.",
          reason: "Saved apps create a personal collection; pinned apps put essentials on the homepage. News remains secondary to the task of reaching a tool.",
        },
      ]}
      outcomeTitle="A working portal, with evidence to build on."
      outcome="Phase 1 launched July 15, 2026. By August 11, the dashboard recorded 49.4K users and 442.1K application launches. Pinned cards accounted for 42.4% of launches, showing that personalized shortcuts had become part of everyday use."
      reflection="Test whether making Saved the default App Library view helps returning users reach familiar tools faster, while keeping discovery easy for new users."
      next={{ href: "/projects/the-manager-journey", title: "The Manager Journey" }}
    />
  );
}
