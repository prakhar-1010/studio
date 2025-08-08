'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useState } from 'react';
import { generateBioSuggestions, type GenerateBioSuggestionsInput } from '@/ai/flows/generate-bio-suggestions';
import { Loader2, Sparkles, Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';


const formSchema = z.object({
  name: z.string().min(2, {
    message: 'Name must be at least 2 characters.',
  }),
  title: z.string().min(2, {
    message: 'Title must be at least 2 characters.',
  }),
  keywords: z.string().min(3, {
    message: 'Please provide some keywords.',
  }),
});

async function getBioSuggestions(input: GenerateBioSuggestionsInput): Promise<{ success: boolean; suggestions?: string[]; message?: string }> {
    'use server';
    try {
        const result = await generateBioSuggestions(input);
        return { success: true, suggestions: result.suggestions };
    } catch (error) {
        console.error('Error generating bio suggestions:', error);
        return { success: false, message: "Failed to generate suggestions. Please try again." };
    }
}


export function BioGenerator() {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      title: '',
      keywords: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setSuggestions([]);
    
    const result = await getBioSuggestions(values);

    if (result.success && result.suggestions) {
      setSuggestions(result.suggestions);
    } else {
       toast({
        variant: "destructive",
        title: "Error",
        description: result.message || "An unknown error occurred.",
      })
    }
    setIsLoading(false);
  }

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Suggestion copied to clipboard.",
    });
  };

  return (
    <Card className="w-full max-w-md shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Sparkles className="text-primary" />
          AI Bio Suggester
        </CardTitle>
        <CardDescription>
          Get personalized greeting or tagline suggestions for your bio.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Jane Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Software Engineer" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="keywords"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Skills & Interests</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. React, UI/UX, coffee" {...field} />
                  </FormControl>
                  <FormDescription>
                    Comma-separated keywords.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate Suggestions
                </>
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
      {suggestions.length > 0 && (
        <CardFooter className="flex flex-col items-start gap-4">
            <h4 className="font-semibold text-sm font-headline">Here are your suggestions:</h4>
            <div className="w-full space-y-2">
            {suggestions.map((suggestion, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-md border bg-muted/50 text-sm">
                    <p className="flex-1 pr-2">{suggestion}</p>
                    <Button variant="ghost" size="icon" onClick={() => handleCopy(suggestion)}>
                        <Copy className="h-4 w-4" />
                        <span className="sr-only">Copy suggestion</span>
                    </Button>
                </div>
            ))}
            </div>
        </CardFooter>
      )}
    </Card>
  );
}
