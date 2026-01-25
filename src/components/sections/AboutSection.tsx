/**
 * About Section Component
 * Displays information about the developer
 */

import { aboutContent, skills } from "@/lib/content/about";

function SkillCard({ category, items }: { category: string; items: string[] }) {
  return (
    <div className='border border-primary/20 rounded-lg p-6 hover:border-primary/50 transition-colors'>
      <h3 className='font-semibold mb-4 text-lg'>{category}</h3>
      <ul className='space-y-2'>
        {items.map((skill) => (
          <li key={skill} className='text-muted-foreground flex items-center'>
            <span className='inline-block w-2 h-2 rounded-full bg-primary mr-3' />
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function AboutSection() {
  return (
    <section id='about' className='py-20 bg-background/50'>
      <div className='container mx-auto px-6'>
        {/* Header */}
        <div className='max-w-2xl mb-16'>
          <h2 className='text-4xl font-bold mb-6'>{aboutContent.title}</h2>
          <p className='text-lg text-muted-foreground leading-relaxed mb-6'>
            {aboutContent.intro}
          </p>
          <p className='text-lg text-muted-foreground leading-relaxed'>
            {aboutContent.description}
          </p>
        </div>

        {/* Highlights */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mb-16'>
          {aboutContent.highlights.map((highlight) => (
            <div key={highlight} className='flex items-center gap-4'>
              <div className='w-2 h-2 rounded-full bg-primary shrink-0' />
              <p className='text-muted-foreground'>{highlight}</p>
            </div>
          ))}
        </div>

        {/* Skills */}
        <div>
          <h3 className='text-2xl font-bold mb-8'>Skills & Expertise</h3>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            {skills.map((skillGroup) => (
              <SkillCard
                key={skillGroup.category}
                category={skillGroup.category}
                items={skillGroup.items}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
