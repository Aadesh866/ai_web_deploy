import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PurpleHub 2027 Planner | Purple Hub",
  description: "Interactive 2027 digital planner and brochure from PurpleHub. 12 months of questions for people leaders with riddles and monthly calendars.",
};

export default function PlannerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
