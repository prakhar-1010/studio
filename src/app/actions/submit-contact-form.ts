'use server';

import { z } from 'zod';

const contactFormSchema = z.object({
  name: z.string().min(2, {
    message: 'Name must be at least 2 characters.',
  }),
  email: z.string().email({
    message: 'Please enter a valid email address.',
  }),
  message: z.string().min(10, {
    message: 'Message must be at least 10 characters.',
  }),
});

export type ContactFormSchema = z.infer<typeof contactFormSchema>;

export async function submitContactForm(data: ContactFormSchema): Promise<{ success: boolean; message: string }> {
  console.log('Received contact form submission:', data);
  // Here you would typically handle the form submission, e.g., send an email or save to a database.
  // For this example, we'll just simulate a success response.
  return new Promise(resolve => setTimeout(() => resolve({ success: true, message: 'Your message has been sent successfully!' }), 1000));
}
