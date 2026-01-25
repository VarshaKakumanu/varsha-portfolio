/**
 * Projects Section Component
 * Displays featured projects using type-safe data
 * Example of best practices in action
 */

import { projects } from "@/lib/data/projects";
import type { Project } from "@/types";

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className='border border-primary/20 rounded-lg p-6 hover:border-primary/50 transition-colors'>
      <div className='space-y-4'>
        <div>
          <h3 className='text-xl font-semibold'>{project.title}</h3>
          <p className='text-muted-foreground mt-2'>{project.description}</p>
        </div>

        <div className='flex flex-wrap gap-2'>
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className='inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium'>
              {tech}
            </span>
          ))}
        </div>

        <div className='flex gap-4 pt-4'>
          {project.github && (
            <a
              href={project.github}
              target='_blank'
              rel='noopener noreferrer'
              className='text-primary hover:underline text-sm font-medium'>
              View Code →
            </a>
          )}
          {project.link && (
            <a
              href={project.link}
              target='_blank'
              rel='noopener noreferrer'
              className='text-primary hover:underline text-sm font-medium'>
              Live Demo →
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

/**
 * Projects Section
 * Displays all projects from the data layer
 */
export default function ProjectsSection() {
  if (projects.length === 0) {
    return (
      <section className='py-20'>
        <div className='container mx-auto px-6 text-center'>
          <p className='text-muted-foreground'>
            No projects to display yet. Check back soon!
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id='projects' className='py-20'>
      <div className='container mx-auto px-6'>
        <h2 className='text-4xl font-bold mb-12'>Featured Projects</h2>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
