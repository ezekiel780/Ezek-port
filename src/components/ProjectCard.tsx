import Link from "next/link";
import { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="py-6">
      <h3 className="mb-3 text-2xl font-bold text-gray-800">{project.title}</h3>
      <p className="mb-4 text-gray-600">{project.description}</p>
      {project.projectUrl && (
        <Link
          href={project.projectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-md bg-blue-600 px-6 py-2 font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-blue-700"
        >
          {project.linkText || "View Project"}
        </Link>
      )}
    </div>
  );
}
