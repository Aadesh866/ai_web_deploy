import { redirect } from 'next/navigation';

export default function PlannerPage() {
  // Redirect to the standalone HTML file
  redirect('/purplehub-planner.html');
}
