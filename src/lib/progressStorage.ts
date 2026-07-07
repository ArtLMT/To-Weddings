import { STORAGE_KEY, seedMilestones, type Milestone } from "@/data/progress";

export function loadMilestones(): Milestone[] {
  if (typeof window === "undefined") return seedMilestones;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedMilestones;
    const parsed = JSON.parse(raw) as Milestone[];
    if (!Array.isArray(parsed) || parsed.length !== seedMilestones.length) {
      return seedMilestones;
    }
    return parsed;
  } catch {
    return seedMilestones;
  }
}

export function saveMilestones(milestones: Milestone[]): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(milestones));
}

export function clearMilestones(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}
