'use client';

import { Menu, SquareTerminal } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";
import { Sheet, SheetTrigger, SheetContent, SheetClose } from "./ui/sheet";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex items-center">
          <SquareTerminal className="h-6 w-6 mr-2 text-primary" />
          <Link href="/" className="text-lg font-bold font-headline">
            Profolio
          </Link>
        </div>
        <nav className="hidden items-center space-x-6 text-sm font-medium md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="grid gap-4 py-6">
                <Link href="/" className="flex items-center space-x-2">
                  <SquareTerminal className="h-6 w-6 text-primary" />
                  <span className="font-bold font-headline">Profolio</span>
                </Link>
                <nav className="grid gap-2">
                {navLinks.map((link) => (
                    <SheetClose asChild key={link.href}>
                        <Link
                            href={link.href}
                            className="flex w-full items-center py-2 text-lg font-semibold"
                        >
                            {link.label}
                        </Link>
                    </SheetClose>
                ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
