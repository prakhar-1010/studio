import Image from 'next/image';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { BioGenerator } from '@/components/bio-generator';

export function AboutSection() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 animate-in fade-in duration-700">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="flex flex-col items-center justify-center space-y-4 text-center lg:text-left lg:items-start">
            <Avatar className="w-32 h-32">
              <AvatarImage src="https://placehold.co/300x300.png" alt="User Avatar" data-ai-hint="professional headshot" />
              <AvatarFallback>ME</AvatarFallback>
            </Avatar>
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
                Welcome to My Profolio
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
                I am a passionate and creative professional dedicated to crafting beautiful and functional web
                experiences. Explore my work and feel free to get in touch.
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <BioGenerator />
          </div>
        </div>
      </div>
    </section>
  );
}
