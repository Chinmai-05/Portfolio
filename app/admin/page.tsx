import { notFound } from 'next/navigation';
import fs from 'fs';
import path from 'path';
import { ProjectItem, VideoItem } from '@/src/lib/schemas';
import AdminClient from './AdminClient';

export const dynamic = 'force-dynamic';

export default function AdminPage() {
  // If not running in development mode, hide the page entirely
  if (process.env.NODE_ENV !== 'development') {
    notFound();
  }

  const contentDir = path.join(process.cwd(), 'content');

  let projects: ProjectItem[] = [];
  try {
    const projectsRaw = fs.readFileSync(path.join(contentDir, 'projects.json'), 'utf-8');
    projects = JSON.parse(projectsRaw);
  } catch {
    projects = [];
  }

  let videos: VideoItem[] = [];
  try {
    const videosRaw = fs.readFileSync(path.join(contentDir, 'videos.json'), 'utf-8');
    videos = JSON.parse(videosRaw);
  } catch {
    videos = [];
  }

  return <AdminClient initialProjects={projects} initialVideos={videos} />;
}
