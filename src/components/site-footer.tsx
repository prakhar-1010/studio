import { Github, Linkedin, Twitter } from "lucide-react";
import { Button } from "./ui/button";

export function SiteFooter() {
    return (
        <footer className="w-full py-6 md:px-8 md:py-8 border-t">
            <div className="container flex flex-col items-center justify-between gap-4 md:flex-row">
                <p className="text-sm text-muted-foreground font-body">
                    &copy; {new Date().getFullYear()} Profolio. All rights reserved.
                </p>
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" asChild>
                        <a href="#" aria-label="Twitter">
                            <Twitter className="h-5 w-5" />
                        </a>
                    </Button>
                    <Button variant="ghost" size="icon" asChild>
                        <a href="#" aria-label="GitHub">
                            <Github className="h-5 w-5" />
                        </a>
                    </Button>
                    <Button variant="ghost" size="icon" asChild>
                        <a href="#" aria-label="LinkedIn">
                            <Linkedin className="h-5 w-5" />
                        </a>
                    </Button>
                </div>
            </div>
        </footer>
    );
}
