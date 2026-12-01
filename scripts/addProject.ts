import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { input, confirm } from '@inquirer/prompts';
import { projectSchema, ProjectItem } from '../src/lib/schemas';

const projectsFilePath = path.join(process.cwd(), 'content', 'projects.json');

async function main() {
  console.log('\n💻 --- Add New Software Project --- \n');

  const title = await input({
    message: 'Project title:',
    validate: (val) => (val.trim().length > 0 ? true : 'Title is required.'),
  });

  const yearInput = await input({
    message: 'Year completed (e.g. 2026):',
    default: new Date().getFullYear().toString(),
  });
  const year = parseInt(yearInput, 10) || new Date().getFullYear();

  const summary = await input({
    message: 'One-line summary (concise pitch):',
    validate: (val) => (val.trim().length > 0 ? true : 'Summary is required.'),
  });

  const techInput = await input({
    message: 'Tech stack tags (comma separated, e.g. Next.js, TypeScript, FastAPI):',
    validate: (val) => (val.trim().length > 0 ? true : 'At least one tech tag is required.'),
  });
  const tech = techInput
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  const highlightsInput = await input({
    message: 'Key bullet points/highlights (semicolon separated):',
    default: '',
  });
  const highlights = highlightsInput
    .split(';')
    .map((h) => h.trim())
    .filter(Boolean);

  const repoUrl = await input({
    message: 'GitHub repository URL (or leave blank):',
    default: 'https://github.com/Chinmai-05',
  });

  const demoUrl = await input({
    message: 'Live demo URL (or leave blank):',
    default: '',
  });

  const videoUrl = await input({
    message: 'Demo video URL (YouTube, Vimeo, or /videos/... or leave blank):',
    default: '',
  });

  const featured = await confirm({
    message: 'Highlight as featured project?',
    default: false,
  });

  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') || 'project';
  const id = `${slug}-${crypto.randomUUID().slice(0, 8)}`;

  const newProject: ProjectItem = {
    id,
    title,
    year,
    summary,
    highlights,
    tech,
    repoUrl,
    demoUrl,
    videoUrl,
    images: [],
    featured,
  };

  const validation = projectSchema.safeParse(newProject);
  if (!validation.success) {
    console.error('\n❌ Project validation failed:', validation.error.format());
    process.exit(1);
  }

  let existingProjects: ProjectItem[] = [];
  if (fs.existsSync(projectsFilePath)) {
    try {
      existingProjects = JSON.parse(fs.readFileSync(projectsFilePath, 'utf-8'));
    } catch {
      existingProjects = [];
    }
  }

  existingProjects.unshift(validation.data);
  fs.writeFileSync(projectsFilePath, JSON.stringify(existingProjects, null, 2), 'utf-8');

  console.log(`\n🎉 Successfully added project: "${title}" (ID: ${id}) to content/projects.json!\n`);
}

main().catch((err) => {
  console.error('\n❌ Error adding project:', err);
  process.exit(1);
});
