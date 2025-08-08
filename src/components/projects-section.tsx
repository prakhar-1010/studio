import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const projects = [
  {
    title: 'Modern E-Commerce Platform',
    description: 'A full-featured e-commerce site built with a focus on performance, scalability, and user experience.',
    image: 'https://placehold.co/600x400',
    tags: ['Next.js', 'TypeScript', 'Stripe', 'GraphQL'],
    hint: 'online store technology',
  },
  {
    title: 'Data Visualization Dashboard',
    description: 'An interactive dashboard for visualizing complex datasets, providing insights through dynamic charts and graphs.',
    image: 'https://placehold.co/600x400',
    tags: ['React', 'D3.js', 'Node.js', 'PostgreSQL'],
    hint: 'analytics charts',
  },
  {
    title: 'Mobile-First Social App',
    description: 'A social networking application designed for mobile, featuring real-time chat and media sharing.',
    image: 'https://placehold.co/600x400',
    tags: ['React Native', 'Firebase', 'Redux'],
    hint: 'mobile application interface',
  },
  {
    title: 'AI-Powered Content Generator',
    description: 'A web tool that leverages generative AI to create marketing copy and blog posts for businesses.',
    image: 'https://placehold.co/600x400',
    tags: ['Python', 'Flask', 'OpenAI API', 'Svelte'],
    hint: 'artificial intelligence robot',
  },
  {
    title: 'Corporate Branding Website',
    description: 'A sleek and professional website for a major corporation, focusing on brand identity and clear communication.',
    image: 'https://placehold.co/600x400',
    tags: ['Gatsby', 'Contentful', 'Tailwind CSS'],
    hint: 'minimalist office design',
  },
  {
    title: 'Open Source UI Library',
    description: 'A reusable component library for developers, published on npm and used by thousands of projects.',
    image: 'https://placehold.co/600x400',
    tags: ['Storybook', 'Rollup.js', 'CSS-in-JS'],
    hint: 'abstract code blocks',
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="w-full py-12 md:py-24 lg:py-32 animate-in fade-in duration-700">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">My Projects</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
              Here is a selection of my recent work. Each project is a testament to my commitment to quality and innovation.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="p-0">
                 <Image
                    src={project.image}
                    alt={`Image of ${project.title}`}
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover"
                    data-ai-hint={project.hint}
                  />
              </CardHeader>
              <CardContent className="p-6">
                <CardTitle className="mb-2 text-xl font-headline">{project.title}</CardTitle>
                <p className="text-muted-foreground font-body">{project.description}</p>
              </CardContent>
              <CardFooter className="p-6 pt-0 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">{tag}</Badge>
                ))}
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
