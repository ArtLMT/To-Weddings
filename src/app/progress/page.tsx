import { Header } from "@/components/Header";
import { ProgressDashboard } from "@/components/progress/ProgressDashboard";

export default function ProgressPage() {
  return (
    <div className="min-h-screen bg-cream">
      <Header variant="marketing" />
      <ProgressDashboard />
    </div>
  );
}
