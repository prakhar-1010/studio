import { AboutSection } from '@/components/about-section';
import { ContactSection } from '@/components/contact-section';
import { ProjectsSection } from '@/components/projects-section';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">
        <AboutSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
