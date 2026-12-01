import { z } from 'zod';

// Helper for flexible URL fields: absolute URL, site-relative path starting with "/", or empty string
export const flexibleUrl = z
  .string()
  .refine(
    (val) => {
      if (val === '') return true;
      if (val.startsWith('/')) return true;
      try {
        new URL(val);
        return true;
      } catch {
        return false;
      }
    },
    { message: 'Must be an absolute URL (https://...), a site-relative path (/...), or empty.' }
  );

export const videoSchema = z.object({
  id: z.string().min(1, 'ID is required'),
  title: z.string().min(1, 'Title is required'),
  client: z.string().default(''),
  category: z.string().min(1, 'Category is required'),
  url: flexibleUrl,
  thumbnail: flexibleUrl.optional().default(''),
  orientation: z.enum(['horizontal', 'vertical']),
  description: z.string().default(''),
  tools: z.array(z.string()).default([]),
  date: z.string().default(''),
  featured: z.boolean().default(false),
  testimonial: z
    .object({
      quote: z.string(),
      author: z.string(),
      role: z.string(),
    })
    .optional(),
  beforeUrl: flexibleUrl.optional().default(''),
  afterUrl: flexibleUrl.optional().default(''),
});

export type VideoItem = z.infer<typeof videoSchema>;

export const projectSchema = z.object({
  id: z.string().min(1, 'ID is required'),
  title: z.string().min(1, 'Title is required'),
  year: z.number().int().positive(),
  summary: z.string().min(1, 'Summary is required'),
  highlights: z.array(z.string()).default([]),
  tech: z.array(z.string()).min(1, 'At least one tech tag is required'),
  repoUrl: flexibleUrl.optional().default(''),
  demoUrl: flexibleUrl.optional().default(''),
  videoUrl: flexibleUrl.optional().default(''),
  images: z.array(flexibleUrl).default([]),
  featured: z.boolean().default(false),
});

export type ProjectItem = z.infer<typeof projectSchema>;

export const siteSchema = z.object({
  name: z.string().min(1),
  brand: z.string().default('Shny Fx'),
  taglines: z.object({
    developer: z.string().min(1),
    editor: z.string().min(1),
  }),
  bio: z.string(),
  social: z.object({
    linkedin: flexibleUrl,
    github: flexibleUrl,
    leetcode: flexibleUrl,
    instagram: flexibleUrl,
    youtube: flexibleUrl,
    fiverr: flexibleUrl,
  }),
  resume: flexibleUrl,
  phone: z.string(),
  showPhone: z.boolean().default(false),
  location: z.string(),
  contactKey: z.string().optional().default(''),
});

export type SiteConfig = z.infer<typeof siteSchema>;

export const skillsSchema = z.object({
  developer: z.object({
    languages: z.array(z.string()),
    frameworks: z.array(z.string()),
    tools: z.array(z.string()),
    core: z.array(z.string()),
  }),
  editor: z.array(z.string()),
  editorNote: z.string().optional(),
});

export type SkillsConfig = z.infer<typeof skillsSchema>;

export const experienceSchema = z.object({
  education: z.array(
    z.object({
      institution: z.string(),
      degree: z.string(),
      period: z.string(),
      score: z.string(),
      details: z.string().optional(),
    })
  ),
  leadership: z.array(
    z.object({
      organization: z.string(),
      role: z.string().optional(),
      period: z.string().optional(),
      description: z.string().optional(),
      featured: z.boolean().optional(),
      tagline: z.string().optional(),
      roles: z
        .array(
          z.object({
            title: z.string(),
            period: z.string(),
            description: z.string().optional(),
          })
        )
        .optional(),
    })
  ),
  certifications: z.array(
    z.object({
      title: z.string(),
      issuer: z.string(),
      date: z.string().optional(),
    })
  ),
});

export type ExperienceConfig = z.infer<typeof experienceSchema>;

export const contactSchema = z.object({
  email: z.string().email(),
  phone: z.string(),
  showPhone: z.boolean(),
  location: z.string(),
  service: z.string(),
  formspreeKey: z.string().optional(),
  web3FormsAccessKey: z.string().optional(),
});

export type ContactConfig = z.infer<typeof contactSchema>;
