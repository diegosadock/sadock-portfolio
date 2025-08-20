export interface Project {
  id: string;
  title: string;
  role?: string;
  period?: string;
  description: string;
  tech: string[];
  image?: string;
  link?: string;
  badges?: string[]; // ex: ["Finalista Shark HUB 2025.1"]
}
