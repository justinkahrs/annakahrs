import { managerCategories } from "@/content/projectCategories";
import type { Metadata } from "next";
import ProjectStory from "@/components/ProjectStory";
import { JourneyVisual } from "@/components/ProjectVisual";

export const metadata: Metadata = {
  title: "The Manager Journey | Anna Kahrs",
  description: "UX research and information architecture for a task-first manager experience at UCSF.",
};

export default function ManagerJourneyPage() {
  return (
    <ProjectStory
      categories={managerCategories}
      number="02"
      title="The Manager Journey"
      category="Research & information architecture · UCSF"
      headline={<>Organized around work.<br /><em>Not the org chart.</em></>}
      summary="Managers needed HR guidance that matched the work in front of them. I led research and information architecture to give that experience a clearer structure."
      role="Lead UX Designer · Research & information architecture"
      scope="Interviews · Survey · Journey mapping · Content structure"
      visual={<JourneyVisual />}
      metrics={[
        { value: "18", label: "Research interviews" },
        { value: "111", label: "Survey responses" },
        { value: "4", label: "Proposed content groups" },
      ]}
      metricNote="These describe the research and proposed structure, not post-launch performance. The diagram above is a simplified presentation of the content groups."
      problem="Guidance and actions lived across a human resources website and a separate employee service platform. Managers had to work out where information belonged, which guidance applied, and where to complete a task."
      contribution="I worked with content owners and subject matter experts to investigate search, navigation, and manager-specific content. I translated the findings into journey maps, a proposed Manager page structure, and recommendations for organizing and maintaining content."
      decisions={[
        {
          insight: "Finding guidance and completing an action span different systems.",
          decision: "Make the handoff between systems explicit.",
          reason: "The journey maps distinguish guidance on the website from actions in the employee service platform. The work focused on the paths between them; redesigning the underlying platform was outside scope.",
        },
        {
          insight: "Research covered the tasks and information managers need.",
          decision: "Organize around the work.",
          reason: "The proposed groups cover hiring and staffing, managing a team, policies and workplace guidelines, and HR systems and tools. They give content a task-based home.",
        },
        {
          insight: "A clearer page also needs clear content boundaries.",
          decision: "Help the team decide what belongs.",
          reason: "I used the findings and an information architecture workshop to develop criteria for what the Manager page should include, link to, or leave elsewhere.",
        },
      ]}
      outcomeTitle="A shared structure for the next design decisions."
      outcome="The work gave the project team research findings, a task-first content framework, and recommendations for the Manager experience. It established direction for the content and navigation without treating a proposed structure as a validated result."
      reflection="Validate the proposed navigation with managers using realistic tasks, then test the points where finding guidance turns into taking action in another system."
      next={{ href: "/projects/ux-lab", title: "UX Lab, a card sorting tool" }}
    />
  );
}
