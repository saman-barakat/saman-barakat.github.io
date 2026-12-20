import {
  Bot, BrainCircuit, Code, Cpu, Database, Plug, Sparkles, TestTubes, Network, Workflow, Layers,
  FlaskConical, Boxes, Microscope, Lightbulb, Globe, type LucideIcon,
} from 'lucide-react';

/**
 * Icons that can be referenced by name from the data files
 * (interests in profile.ts, groups in skills.ts).
 * To use another Lucide icon (https://lucide.dev/icons), import it and add it here.
 */
export const iconMap: Record<string, LucideIcon> = {
  Bot, BrainCircuit, Code, Cpu, Database, Plug, Sparkles, TestTubes, Network, Workflow, Layers,
  FlaskConical, Boxes, Microscope, Lightbulb, Globe,
};

export function getIcon(name: string): LucideIcon {
  return iconMap[name] ?? Sparkles;
}
